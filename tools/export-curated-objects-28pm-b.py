#!/usr/bin/env python3
"""Export only the verified historical glyphs for 盧、系、律、基.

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
UPSTREAM_FONT_BLOBS = {'oracle-25.woff2': 'ee589d44e70766ac41741d6b0128650f4aa40488', 'bronze-29.woff2': '173f081b440a650a904cb6db2a642712dd6212dd', 'seal-24.woff2': '4c50ac56053ff1e8d4605746557dbaf6d52d2350', 'clerical-39.woff2': '424daac213dfc5ec29157d3d087b948bfb0e7ac9', 'oracle-10.woff2': '478a808252ac2a77e6cbb8d69a8552f914b0ec5c', 'bronze-10.woff2': '13188351737e6899114a6bc4de3e387dc6f1531e', 'seal-5.woff2': 'cd78d69e5f90cfc27fd0a938a33688f781f92db9', 'clerical-14.woff2': '3ffd15ab145230e6d7609852507f4035c585e3f8', 'oracle-5.woff2': 'b62ccee3acac007555c43b36559aa5c57858a2e4', 'bronze-5.woff2': 'cef1647615efb008f01a5faa78d7eda3f8d5bfae', 'seal-3.woff2': 'bce1f07e160aad7675aa914d329833e86d7ffbe0', 'clerical-8.woff2': 'abbed311e6e4d84fb69af8d5ac5787f506b7e3e2', 'oracle-3.woff2': 'c2a379f0c5dd99d9d70814109d11a59e4872d563', 'bronze-4.woff2': 'f53e8a41242268aab893bdd2eb5bd374a8670859', 'seal-2.woff2': 'eceb369bf3baf317c00f98f2b8d5fe4f53f22d40', 'clerical-5.woff2': '69302622f0cc1711f6ab8856afd0be34868382bd'}
START = "// BEGIN GENERATED CURATED OBJECTS 28PM B GLYPHS (tools/export-curated-objects-28pm-b.py)"
END = "// END GENERATED CURATED OBJECTS 28PM B GLYPHS"
RECORDS = (('charcoal-brazier', '盧', 'c021', (('oracle-42_E594', 'oracle-25.woff2', 1, None), ('bronze-32_E539', 'bronze-29.woff2', 0, None), ('seal-27_76E7', 'seal-24.woff2', 0, None), ('clerical-92_E325', 'clerical-39.woff2', 1, None))), ('linked-threads', '系', 'c023', (('oracle-43_F0DC', 'oracle-10.woff2', 1, None), ('bronze-103_EC52', 'bronze-10.woff2', 0, None), ('seal-27_7CFB', 'seal-5.woff2', 0, None), ('clerical-94_E179', 'clerical-14.woff2', 0, None))), ('written-law', '律', 'c011', (('oracle-41_E9E2', 'oracle-5.woff2', 1, None), ('bronze-35_EB2B', 'bronze-5.woff2', 1, None), ('seal-27_5F8B', 'seal-3.woff2', 0, None), ('clerical-91_EB0F', 'clerical-8.woff2', 0, None))), ('earthen-foundation', '基', 'c007', (('oracle-45_E7CC', 'oracle-3.woff2', 4, None), ('bronze-34_E02F', 'bronze-4.woff2', 0, None), ('seal-27_57FA', 'seal-2.woff2', 0, None), ('clerical-94_E501', 'clerical-5.woff2', 0, None))))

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
    for prefix, char, chunk, witnesses in RECORDS:
        require(heads[char][3] == 15 and heads[char][5] == chunk, f"Missing four stage archive coverage: {char}")
        rows = assignment(f"archive/shards/{chunk}.js", f'window.ZimaiArchiveShards["{chunk}"] = ')[char]
        by_id = {item[0]: item for item in rows}
        for period, (witness, filename, slot, blob) in enumerate(witnesses):
            row = by_id[witness]
            require(row[1] == period, f"Mismatched period: {witness}")
            key = prefix + "-" + PERIODS[period]
            if row[7]:
                require(period == 0 and filename is None and row[8] == "CC-BY-4.0", "Incorrect JGW witness")
                original = row[7]
                jgw = row[5]
                require(row[6] == JGW + jgw + ".svg", "Incorrect JGW provenance")
                data = (ROOT / original).read_bytes()
                require(git_blob(data) == blob, f"Original JGW bytes changed: {char}")
                glyphs[key] = {"image": original, "period": SCRIPTS[period], "label": f"档案归字摹本 · JGW {jgw}", "source": f"Qing-sheng Li、Yu-lin Bian，《Oracle Bone Glyphs: Parametric Vector Dataset》v0.3（DOI:10.5281/zenodo.22467946）· 数据集归字「{char}」，编号 {jgw}；原始 SVG 未改动", "url": row[6], "license": "CC BY 4.0", "assetSource": row[6], "alt": f"JGW {jgw} 数据集归字「{char}」的甲骨文摹本", "witnessId": witness}
                provenance[key] = {"character": char, "chunk": chunk, "period": period, "witnessId": witness, "sourceUrl": row[6], "license": row[8], "image": original, "gitBlob": blob, "sha256": hashlib.sha256(data).hexdigest()}
                continue
            require(row[8] == "CC0-1.0" and row[6].startswith(("https://www.zdic.net/", "https://xiaoxue.iis.sinica.edu.tw/")), f"Incorrect source: {witness}")
            require(slots[char][witness] == slot, f"Witness not verified at slot {slot}: {witness}")
            require(sum(1 for candidate, actual_slot in slots[char].items() if candidate.startswith(PERIODS[period] + "-") and actual_slot == slot) == 1, f"Ambiguous glyph: {witness}")
            require(filename.startswith(PERIODS[period] + "-") and filename in hashes, f"Mismatched font period: {filename}")
            font_path = ROOT / "archive/typography" / filename
            exported, glyph_name, viewbox = export_outline(font_path, hashes[filename], char, slot)
            image = "assets/glyphs/batch/" + key + ".svg"
            write_or_check(ROOT / image, exported, args.check)
            citation = " · ".join(dict.fromkeys(x for x in (row[4], row[2], row[3]) if x))
            label = citation + " · 由已核验字体轮廓导出"
            font_url = ATLAS_BASE + "fonts/" + filename
            glyphs[key] = {"image": image, "period": SCRIPTS[period], "label": label, "source": f"档案材料 · {citation} · 字形 {row[5]}；由已核验字体轮廓导出（識印固定版本 {ATLAS}，{filename}，slot {slot}）", "url": row[6], "license": "CC0 1.0", "assetSource": font_url, "alt": f"{citation} 中「{char}」的{SCRIPTS[period]}字形，由已核验字体轮廓导出", "witnessId": witness}
            provenance[key] = {"character": char, "chunk": chunk, "period": period, "witnessId": witness, "sourceUrl": row[6], "license": row[8], "image": image, "font": str(font_path.relative_to(ROOT)), "fontSha256": hashes[filename], "fontUrl": font_url, "fontGitBlob": UPSTREAM_FONT_BLOBS[filename], "slot": slot, "glyphName": glyph_name, "viewBox": viewbox, "sha256": hashlib.sha256(exported).hexdigest()}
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
    write_or_check(ROOT / "assets/glyphs/batch/curated-objects-28pm-b-sources.json", manifest_data, args.check)
    print("PASS" if args.check else "Generated", len(glyphs), "exact archive witnesses (untouched JGW originals and pinned-font outlines)")


if __name__ == "__main__":
    main()
