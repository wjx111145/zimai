"""Generate explicit, source-bound single-head dictionary cross references."""
import argparse
from collections import defaultdict
from hashlib import sha256
import importlib.util
from io import BytesIO
import json
from pathlib import Path
import re
import subprocess
from zipfile import ZipFile

ROOT=Path(__file__).resolve().parent.parent

def module(filename,name):
 spec=importlib.util.spec_from_file_location(name,ROOT/"tools"/filename)
 m=importlib.util.module_from_spec(spec)
 spec.loader.exec_module(m)
 return m

def rows_for(mod, raw, wanted):
 """Retain even reference-only rows verbatim; evaluate eligibility separately."""
 with ZipFile(BytesIO(raw)) as package:
  workbook=package.read(mod.WORKBOOK)
 with ZipFile(BytesIO(workbook)) as tables:
  with tables.open("xl/sharedStrings.xml") as stored:
   strings=mod.read_strings(stored)
  with tables.open("xl/worksheets/sheet1.xml") as sheet:
   for row in mod.xml_elements(sheet,"row"):
    cells={cell.attrib["r"].rstrip("0123456789"):cell for cell in row}
    h=mod.read_cell(cells["A"],strings)
    if h in wanted:
     entry={col:mod.read_cell(cell,strings) for col,cell in cells.items()}
     yield [entry.get(col) for col in "ABCDEFGHIJKLMNOPQR"]

def read_assign(file):
 return json.loads(file.read_text().split(" = ",1)[1].rstrip(";\n"))

def main():
 p=argparse.ArgumentParser(description=__doc__)
 p.add_argument("sources",type=Path)
 p.add_argument("--check",action="store_true")
 args=p.parse_args()
 generator=module("build-dictionary-only.py","generator")
 mod=module("import-modern-definitions.py","modern")
 for f,h in generator.HASHES.items():
  assert sha256((args.sources/f).read_bytes()).hexdigest()==h,f
 raw=mod.read_verified(args.sources/"dict.zip",mod.WORKBOOK_ZIP_SHA256)
 subprocess.run(["node",str(ROOT/"tools/common-baseline.cjs"),str(args.sources)],check=True,stdout=subprocess.DEVNULL)
 baseline=json.loads((args.sources/"baseline.json").read_text())
 alias=dict(read_assign(ROOT/"archive/common-search-aliases.js"))
 dict_only=read_assign(ROOT/"archive/dictionary-only/index.js")
 candidates={r["h"]:r for r in baseline["rows"] if not(r["exact"] or r["ambiguous"] or r["retainsMeaning"] or r["directModern"] or r["directGloss"] or r["directExplanation"] or r["h"] in alias or r["h"] in dict_only)}
 variants=defaultdict(dict)
 for line in (args.sources/"Unihan_Variants.txt").read_text().splitlines():
  if not line.startswith("U+"):continue
  cp,key,value=line.split("\t")
  if key in ("kTraditionalVariant","kSimplifiedVariant"):
   variants[chr(int(cp[2:],16))][key]=[chr(int(v[2:],16)) for v in value.split()]
 refs=defaultdict(list)
 for row in rows_for(mod,raw,candidates):refs[row[0]].append(row)
 links={}
 for h,rows in refs.items():
  if len(rows)!=1:continue
  source=rows[0]
  match=re.fullmatch(r"(?:「(.)」的異體字。|同「(.)」。)",source[15] or "")
  if not match:continue # no compound, reading-only or ambiguous links
  t=match.group(1) or match.group(2)
  if candidates[h]["alt"] and candidates[h]["alt"]!=[t]:continue
  # The source is an explicit reference rather than an automatic alias.
  # Ignore the input's self-listing, but require exactly one other form and
  # exactly one reverse correspondent.
  if [c for c in variants[h].get("kTraditionalVariant",[]) if c!=h]!=[t] or variants[t].get("kSimplifiedVariant")!=[h]:continue
  links[h]=t
 # Only include a head with at least one complete, meaningful target row
 # under the existing unmodified MOE source selection policy.
 targets=defaultdict(list)
 for row in mod.source_rows(raw,set(links.values())):targets[row[0]].append(row)
 index={}; shards=defaultdict(dict)
 for h,t in sorted(links.items()):
  if not targets[t] or not any(re.search(r"\[(?:名|動|形|副|介|代|助|連|歎|擬聲|詞|數|量|嘆|助詞|語助)\]",row[15]) for row in targets[t]):continue
  chunk=f"x{ord(t)%8:02x}"
  index[h]=[t,chunk]
  shards[chunk][h]=refs[h]+targets[t]
 prefix="// 原始完整数据列：中華民國教育部《重編國語辭典修訂本》2015_20260929，CC BY-ND 3.0 臺灣。\n"
 serial=lambda x:json.dumps(x,ensure_ascii=False,separators=(",",":"))
 out=ROOT/"archive/dictionary-xref"
 files={out/"index.js":prefix+"window.ZimaiDictionaryXrefIndex = "+serial(index)+";\n"}
 for chunk,record in sorted(shards.items()):
  files[out/(chunk+".js")]=prefix+"window.ZimaiDictionaryXrefRows ??= Object.create(null);\nwindow.ZimaiDictionaryXrefRows["+serial(chunk)+"] = "+serial(record)+";\n"
 if args.check:
  assert set(out.glob("*.js"))==set(files)
  for path,content in files.items():assert path.read_text()==content,path
 else:
  out.mkdir(exist_ok=True)
  for path,content in files.items():path.write_text(content)
 print(json.dumps({"source_heads":len(index),"explicit_reference_rows":len(index),"target_rows":sum(len(rows)-1 for shard in shards.values() for rows in shard.values()),"shards":len(shards)}))
if __name__=="__main__":main()
