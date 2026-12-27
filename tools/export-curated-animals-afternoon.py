#!/usr/bin/env python3
"""Export only the verified historical glyphs for 豚、逐、齒、血、蜀.

Requires Python FontTools + Brotli (exported with fonttools 4.57.0). Source WOFF2 files
and their manifest are bundled and pinned; no network or hand tracing.
Run with --check to verify the generated SVGs and JS/JSON metadata exactly.
"""
import argparse
import hashlib
import json
import math
from pathlib import Path
import re

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[1]
PERIODS = ("oracle", "bronze", "seal", "clerical")
SCRIPTS = ("甲骨文", "金文", "小篆", "隶书")
ATLAS = "ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9"
ATLAS_BASE = f"https://github.com/InkStain258/glyph-atlas/blob/{ATLAS}/"
JGW = "https://github.com/aylqs2025/oracle-bone-jgw-1203/blob/v0.3/data/svg_polyline/"
MANIFEST_SHA = "fd4bc3d07be2384df79cf3241ed40800587bd012a7fdd2582d2a384464d00996"
UPSTREAM_FONT_BLOBS = {'bronze-16.woff2': '3039ed8ea32eec00612b7c26b934e674d36df59b', 'seal-9.woff2': '1b9c93eedfb878f03aff96b10199ba743eb59136', 'clerical-23.woff2': 'd48bbe38be1d92bfa964c340e8c8e22bcaec4537', 'bronze-13.woff2': 'c0fc07216faa28a2c303578092a1098d0f5b27d3', 'seal-6.woff2': 'a6ae0eae12fb82eca27903d7cb30d9241a31be92', 'clerical-18.woff2': '93659f2e242cb10ee827cb13606aa338df55abeb', 'bronze-39.woff2': '54741d20efc9aa1b77088d9bbd82fe4ee2e346b2', 'seal-36.woff2': 'bd87713e3ea3b02ac55e7d895df253426599437a', 'clerical-54.woff2': '878b71fe93d0aae38c6f680c0af22d7c08d12629', 'bronze-11.woff2': '8439b0b929639a2c99dc08498b2415bb1e15bab3', 'seal-5.woff2': 'cd78d69e5f90cfc27fd0a938a33688f781f92db9', 'clerical-15.woff2': 'df2dfc67f54d0944ef09a084e8c237b2616b6d68', 'bronze-9.woff2': '059c4f4ea9d5f1e93614399e586ce6919ec03725', 'seal-4.woff2': 'f658aab82b68e2a1f86e4d97b842e7bbcbc6699c', 'clerical-12.woff2': '5691cd4f86601da146837919fde5593d245b04f7'}
START = "// BEGIN GENERATED CURATED ANIMALS AFTERNOON GLYPHS (tools/export-curated-animals-afternoon.py)"
END = "// END GENERATED CURATED ANIMALS AFTERNOON GLYPHS"
RECORDS = (('piglet', '豚', 'c029', '0697', '5e71b90005841a08ea7d92b9605978e02d23bda7', (('bronze-33_E812', 'bronze-16.woff2', 0), ('seal-27_EDAA', 'seal-9.woff2', 0), ('clerical-93_E721', 'clerical-23.woff2', 0))), ('pursue', '逐', 'c031', '0118', '87ee24ea059823c66d7ecd3c26c024fdc43b09fb', (('bronze-31_E8C4', 'bronze-13.woff2', 0), ('seal-27_9010', 'seal-6.woff2', 0), ('clerical-91_EA08', 'clerical-18.woff2', 0))), ('teeth', '齒', 'c037', '0136', '1cd829d9ad0fd057b5073bb43f79418900cdf97b', (('bronze-31_EA35', 'bronze-39.woff2', 0), ('seal-27_9F52', 'seal-36.woff2', 0), ('clerical-91_EB98', 'clerical-54.woff2', 0))), ('blood', '血', 'c028', '0378', '70869e960ce4b72801c5fe38eb6c50fe7f204ed5', (('bronze-101_F842', 'bronze-11.woff2', 0), ('seal-27_8840', 'seal-5.woff2', 0), ('clerical-92_E37A', 'clerical-15.woff2', 1))), ('silkworm-shu', '蜀', 'c027', '0956', '0519542a7defa0cd558678a769100cd37659d580', (('bronze-33_F7D4', 'bronze-9.woff2', 0), ('seal-27_8700', 'seal-4.woff2', 0), ('clerical-94_E3EB', 'clerical-12.woff2', 0))))

def require(value, message):
    if not value:
        raise ValueError(message)


def assignment(path, prefix):
    source = (ROOT / path).read_text(encoding="utf-8")
    content = source.split(prefix, 1)[1].lstrip()
    # The checked-in witness-fonts assignment has one final JS-only comma.
    content = re.sub(r",\s*}(?=;?\s*$)", "}", content)
    value, rest = json.JSONDecoder().raw_decode(content)
    require(content[rest:].strip() in ("", ";"), f"Unexpected assignment tail: {path}")
    return value


def git_blob(data):
    return hashlib.sha1(f"blob {len(data)}\0".encode() + data).hexdigest()


def n(value):
    return str(int(value)) if int(value) == value else str(value)


def export_outline(path, digest, char, slot):
    data = path.read_bytes()
    require(hashlib.sha256(data).hexdigest() == digest, f"Pinned font hash failure: {path}")
    require(git_blob(data) == UPSTREAM_FONT_BLOBS[path.name], f"Font differs from pinned upstream Git blob: {path}")
    with TTFont(path) as font:
        cmap = font.getBestCmap()
        require(ord(char) in cmap, f"{char} absent from {path}")
        name = cmap[ord(char)]  # slot 0 = the untouched cmap glyph.
        # The bundled font uses optional ss01..ss09 single substitutions only.
        # Check that no alternate is applied by default and that glyph IDs are distinct.
        if "GSUB" in font:
            gsub = font["GSUB"].table
            (script,) = gsub.ScriptList.ScriptRecord
            require(script.ScriptTag == "DFLT" and not script.Script.LangSysRecord,
                    f"Unexpected GSUB script in {path}")
            default = script.Script.DefaultLangSys
            require(default.ReqFeatureIndex == 0xFFFF, f"Required substitution in {path}")
            alternates = set()
            for index in default.FeatureIndex:
                feature = gsub.FeatureList.FeatureRecord[index]
                require(re.fullmatch(r"ss0[1-9]", feature.FeatureTag), f"Unexpected GSUB feature in {path}")
                (lookup_index,) = feature.Feature.LookupListIndex
                lookup = gsub.LookupList.Lookup[lookup_index]
                require(lookup.LookupType == 1 and lookup.LookupFlag == 0, f"Unexpected GSUB lookup in {path}")
                for sub in lookup.SubTable:
                    if name in sub.mapping:
                        alt = sub.mapping[name]
                        require(alt != name and alt not in alternates, f"Repeated slot for {char} in {path}")
                        alternates.add(alt)
        if slot:
            table=font['GSUB'].table
            feature=next(fr.Feature for fr in table.FeatureList.FeatureRecord if fr.FeatureTag==f'ss{slot:02d}')
            require(len(feature.LookupListIndex)==1,'Unexpected lookup count')
            lookup=table.LookupList.Lookup[feature.LookupListIndex[0]]
            require(lookup.LookupType==1 and lookup.LookupFlag==0,'Unexpected GSUB lookup')
            matches=[sub.mapping[name] for sub in lookup.SubTable if name in sub.mapping]
            require(len(matches)==1 and matches[0]!=name,'Missing alternate glyph')
            name=matches[0]
        glyph_set = font.getGlyphSet()
        glyph = glyph_set[name]
        flip = (1, 0, 0, -1, 0, 0)
        bounds = BoundsPen(glyph_set)
        glyph.draw(TransformPen(bounds, flip))
        require(bounds.bounds is not None, f"Missing glyph outline: {char} in {path}")
        xmin, ymin, xmax, ymax = bounds.bounds
        require(all(math.isfinite(v) for v in bounds.bounds) and xmax > xmin and ymax > ymin,
                f"Invalid bounds: {char} in {path}")
        viewport = (xmin, ymin, xmax - xmin, ymax - ymin)
        pen = SVGPathPen(glyph_set)
        glyph.draw(TransformPen(pen, flip))
        commands = pen.getCommands()
        require(commands and commands.startswith("M") and "Z" in commands, f"Invalid contour: {char}")
        svg = (
            '<?xml version="1.0" encoding="UTF-8"?>\n'
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{" ".join(map(n, viewport))}">\n'
            f'<path fill="#111" d="{commands}"/>\n</svg>\n'
        ).encode("utf-8")
        return svg, name, [float(v) for v in viewport]


def write_or_check(path, data, check):
    if check:
        require(path.is_file() and path.read_bytes() == data, f"Generated file differs: {path.relative_to(ROOT)}")
    else:
        path.write_bytes(data)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    manifest = (ROOT / "archive/typography/SHA256SUMS.txt").read_bytes().replace(b"\r\n", b"\n")
    require(hashlib.sha256(manifest).hexdigest() == MANIFEST_SHA, "Typography manifest is not the pinned version")
    hashes = {name: digest for digest, name in (line.split() for line in manifest.decode("ascii").splitlines())}
    slots = assignment("archive/witness-fonts.js", "window.ZimaiWitnessFonts=")
    heads = {row[0]: row for row in assignment("archive/index.js", "window.ZimaiArchiveIndex = ")["rows"]}
    glyphs, provenance = {}, {}
    for prefix, char, chunk, jgw, blob, later in RECORDS:
        require(heads[char][3] == 15 and heads[char][5] == chunk, f"Missing four script archive coverage: {char}")
        rows = assignment(f"archive/shards/{chunk}.js", f'window.ZimaiArchiveShards["{chunk}"] = ')[char]
        by_id = {item[0]: item for item in rows}
        oracle = by_id["oracle-" + jgw]
        original = f"archive/illustrations/jgw-1203/{jgw}.svg"
        require(oracle[1] == 0 and oracle[7] == original and oracle[8] == "CC-BY-4.0", "Incorrect JGW witness")
        require(oracle[5] == jgw and oracle[6] == JGW + jgw + ".svg", "Incorrect JGW provenance")
        data = (ROOT / original).read_bytes()
        require(git_blob(data) == blob, f"Original JGW bytes changed: {char}")
        key = prefix + "-oracle"
        glyphs[key] = {
            "image": original, "period": SCRIPTS[0], "label": f"档案归字摹本 · JGW {jgw}",
            "source": f"Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「{char}」，编号 {jgw}；原始 SVG 未改动",
            "url": oracle[6], "license": "CC BY 4.0", "assetSource": oracle[6],
            "alt": f"JGW {jgw} 数据集归字「{char}」的甲骨文摹本", "witnessId": oracle[0],
        }
        provenance[key] = {"character": char, "chunk": chunk, "period": 0, "witnessId": oracle[0],
                           "sourceUrl": oracle[6], "license": oracle[8], "image": original,
                           "gitBlob": blob, "sha256": hashlib.sha256(data).hexdigest()}
        for period, (witness, filename, slot) in enumerate(later, 1):
            row = by_id[witness]
            require(row[1] == period and row[8] == "CC0-1.0", f"Incorrect later period or license: {witness}")
            require(row[6].startswith(("https://www.zdic.net/", "https://xiaoxue.iis.sinica.edu.tw/")), f"Unexpected later source: {witness}")
            require(not row[7], f"Prefer the independent archive image over font export: {witness}")
            require(slots[char][witness] == slot, f"Witness not verified at slot {slot}: {witness}")
            require(sum(1 for candidate, actual_slot in slots[char].items()
                        if candidate.startswith(PERIODS[period] + "-") and actual_slot == slot) == 1,
                    f"Ambiguous default glyph: {witness}")
            require(filename.startswith(PERIODS[period] + "-") and filename in hashes,
                    f"Mismatched font period: {filename}")
            font_path = ROOT / "archive/typography" / filename
            exported, glyph_name, viewbox = export_outline(font_path, hashes[filename], char, slot)
            key = prefix + "-" + PERIODS[period]
            image = "assets/glyphs/batch/" + key + ".svg"
            write_or_check(ROOT / image, exported, args.check)
            # Use the exact catalogue terms; the source is the material, while
            # the assetSource is the pinned font from which its outline was exported.
            citation = " · ".join(dict.fromkeys(x for x in (row[4], row[2], row[3]) if x))
            label = citation + " · 由已核验字体轮廓导出"
            font_url = ATLAS_BASE + "fonts/" + filename
            glyphs[key] = {
                "image": image, "period": SCRIPTS[period], "label": label,
                "source": f"档案材料 · {citation} · 字形 {row[5]}；由已核验字体轮廓导出（識印固定版本 {ATLAS}，{filename}，slot {slot}）",
                "url": row[6], "license": "CC0 1.0", "assetSource": font_url,
                "alt": f"{citation} 中「{char}」的{SCRIPTS[period]}字形，由已核验字体轮廓导出",
                "witnessId": witness,
            }
            provenance[key] = {"character": char, "chunk": chunk, "period": period, "witnessId": witness,
                               "sourceUrl": row[6], "license": row[8], "image": image,
                               "font": str(font_path.relative_to(ROOT)), "fontSha256": hashes[filename],
                               "fontUrl": font_url, "fontGitBlob": UPSTREAM_FONT_BLOBS[filename], "slot": slot, "glyphName": glyph_name,
                               "viewBox": viewbox, "sha256": hashlib.sha256(exported).hexdigest()}
    block = (START + "\nObject.assign(window.ANCIENT_GLYPHS, " +
             json.dumps(glyphs, ensure_ascii=False, indent=2) + ");\n" + END)
    path = ROOT / "batch-glyphs.js"
    existing = path.read_text(encoding="utf-8")
    if args.check:
        require(existing.count(START) == existing.count(END) == 1,
                "Missing or duplicated generated glyph metadata")
        begin, finish = existing.index(START), existing.index(END) + len(END)
        require(existing[begin:finish] == block, "Generated JS metadata differs")
    else:
        if START in existing:
            require(existing.count(START) == existing.count(END) == 1, "Invalid generated metadata region")
            begin, finish = existing.index(START), existing.index(END) + len(END)
            existing = existing[:begin] + block + existing[finish:]
        else:
            existing = existing.rstrip() + "\n\n" + block + "\n"
        path.write_text(existing, encoding="utf-8")
    manifest_data = (json.dumps({"atlasCommit": ATLAS, "records": provenance}, ensure_ascii=False, indent=2) + "\n").encode()
    write_or_check(ROOT / "assets/glyphs/batch/curated-animals-afternoon-sources.json", manifest_data, args.check)
    print("PASS" if args.check else "Generated", len(glyphs), "exact archive witnesses (5 untouched JGW originals, 15 pinned-font outlines)")


if __name__ == "__main__":
    main()
