"""Generate independent modern dictionary lookup for Level 1 gaps, retaining full source rows."""
import argparse
from collections import defaultdict
from hashlib import sha256
import importlib.util
import json
from pathlib import Path
import subprocess

ROOT=Path(__file__).resolve().parent.parent
HASHES={
 "a.txt":"4aac5efd4e149898e00829b16394e7c74aa2d78b7382ed2a069cbf69bf188858",
 "b.txt":"b9a98c5d1a4b0aec2c0867bbccbdfb4a453540f602dc612f05a1b0d3518dd93e",
 "mapping.txt":"11612f76f6b14e2d42285506afe495fd7fedd473cd6c9c2fbdb75fda78f6bccd",
 "Unihan_Variants.txt":"3f23cd71872633f3350875d25bd388e83b60fa71807634c9a600ec26f38a68ab"
}
def main():
 p=argparse.ArgumentParser(description=__doc__)
 p.add_argument("sources",type=Path)
 p.add_argument("--check",action="store_true")
 args=p.parse_args()
 for f,h in HASHES.items():
  assert sha256((args.sources/f).read_bytes()).hexdigest()==h,f
 spec=importlib.util.spec_from_file_location("modern",ROOT/"tools/import-modern-definitions.py")
 modern=importlib.util.module_from_spec(spec);spec.loader.exec_module(modern)
 raw=modern.read_verified(args.sources/"dict.zip",modern.WORKBOOK_ZIP_SHA256)
 subprocess.run(["node",str(ROOT/"tools/common-baseline.cjs"),str(args.sources)],check=True,stdout=subprocess.DEVNULL)
 baseline=json.loads((args.sources/"baseline.json").read_text())
 aliastext=(ROOT/"archive/common-search-aliases.js").read_text().split(" = ",1)[1].rstrip(";\n")
 aliases=dict(json.loads(aliastext))
 variants=defaultdict(dict)
 for line in (args.sources/"Unihan_Variants.txt").read_text().splitlines():
  if not line.startswith("U+"): continue
  cp,key,values=line.split("\t")
  if key in ("kTraditionalVariant","kSimplifiedVariant"):
   variants[chr(int(cp[2:],16))][key]=[chr(int(v[2:],16)) for v in values.split()]
 heads=modern.archive_heads(ROOT/"archive/index.js")
 candidates={}
 for r in baseline["rows"]:
  h=r["h"]
  if r["exact"] or r["directModern"] or r["directGloss"] or r["directExplanation"] or h in aliases:continue
  choices=[h]
  # Exact source heads are never conflated with another writing. Fallback only
  # where official appendix and strict reciprocal singleton UniHan agree.
  if not r["ambiguous"] and len(r["alt"])==1:
   t=r["alt"][0]
   if t not in heads and variants[h].get("kTraditionalVariant")==[t] and variants[t].get("kSimplifiedVariant")==[h]:
    choices.append(t)
  candidates[h]=choices
 wanted={c:1 for choices in candidates.values() for c in choices}
 rows=modern.source_rows(raw,wanted)
 by_head=defaultdict(list)
 for row in rows:by_head[row[0]].append(row)
 lookup={}; shards=defaultdict(dict)
 for h,choices in candidates.items():
  t=next((t for t in choices if by_head[t]),None)
  if not t:continue
  chunk=f"d{ord(t)%16:02x}"
  lookup[h]=[t,chunk]
  shards[chunk][t]=by_head[t]
 prefix="// 原始完整数据列：中華民國教育部《重編國語辭典修訂本》2015_20260929，CC BY-ND 3.0 臺灣。\n"
 serial=lambda x:json.dumps(x,ensure_ascii=False,separators=(",",":"))
 out=ROOT/"archive/dictionary-only"
 files={out/"index.js":prefix+"window.ZimaiDictionaryIndex = "+serial(lookup)+";\n"}
 for chunk,record in sorted(shards.items()):
  files[out/(chunk+".js")]=prefix+"window.ZimaiDictionaryRows ??= Object.create(null);\nwindow.ZimaiDictionaryRows["+serial(chunk)+"] = "+serial(record)+";\n"
 if args.check:
  assert set(out.glob("*.js"))==set(files)
  for path,content in files.items():assert path.read_text()==content,path
 else:
  out.mkdir(exist_ok=True)
  for path,content in files.items():path.write_text(content)
 print(json.dumps({"exact":sum(h==t for h,(t,c) in lookup.items()),"mapped":sum(h!=t for h,(t,c) in lookup.items()),"total":len(lookup),"shards":len(shards),"source_rows":sum(len(rows) for shard in shards.values() for rows in shard.values())}))
if __name__=="__main__":main()
