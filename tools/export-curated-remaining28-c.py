#!/usr/bin/env python3
"""Export only the verified historical glyphs for 禮、會、寧、豐.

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
UPSTREAM_FONT_BLOBS = {'oracle-25.woff2': 'ee589d44e70766ac41741d6b0128650f4aa40488', 'bronze-30.woff2': 'd21df371f810a1f74c0d13c1ba39a5037c339d7b', 'seal-25.woff2': 'c99265798fd56a83e80cdc74502986f20473a019', 'clerical-40.woff2': '26039078d66f00143bb519fa5bb65667610f9e23', 'oracle-22.woff2': 'b0c1809a250fef6384f710075890363644b9d9f1', 'bronze-26.woff2': '20635db05eee694b95135892a479105bcef1a3bd', 'seal-21.woff2': '0766fadc9e8a48d1cab330f56ee553be57f3b08b', 'clerical-35.woff2': '8bd7fba6c2b63da0dae9f84dbf47f730fc378b28', 'oracle-21.woff2': 'e3fd9ef83718f683f991b3510e109db6b5c2d82e', 'bronze-23.woff2': 'd3ffecd893b6153fccc677b00d133bc68796f06b', 'seal-18.woff2': '6d594f008b8d5d01647980fd9c1e8a26b3620106', 'clerical-31.woff2': '3c7c5e8305eb3674c289f4f04a1cadf6757597cf', 'oracle-27.woff2': '484e30d77739344cb6c0b353a9d54b89d7eda083', 'bronze-34.woff2': 'dec9d094285229dfde7dde6c6a4b982baf7d4335', 'seal-30.woff2': '85af9a8092944725e3b5913fce76fed4f92fb7ba', 'clerical-47.woff2': '10c411a864d33c32be878b3ad573c817523fdb5e'}
START = "// BEGIN GENERATED CURATED REMAINING28 C GLYPHS (tools/export-curated-remaining28-c.py)"
END = "// END GENERATED CURATED REMAINING28 C GLYPHS"
RECORDS = (('jade-rites', '禮', 'c022', (('oracle-42_E569', 'oracle-25.woff2', 1, None), ('bronze-32_E473', 'bronze-30.woff2', 1, None), ('seal-27_79AE', 'seal-25.woff2', 0, None), ('clerical-91_E0A5', 'clerical-40.woff2', 2, None))), ('lid-union', '會', 'c014', (('oracle-44_E25C', 'oracle-22.woff2', 1, None), ('bronze-32_E726', 'bronze-26.woff2', 0, None), ('seal-27_6703', 'seal-21.woff2', 0, None), ('clerical-92_E488', 'clerical-35.woff2', 1, None))), ('household-peace', '寧', 'c009', (('oracle-42_E415', 'oracle-21.woff2', 1, None), ('bronze-32_E371', 'bronze-23.woff2', 2, None), ('seal-27_5BE7', 'seal-18.woff2', 0, None), ('clerical-92_E210', 'clerical-31.woff2', 1, None))), ('abundant-tone', '豐', 'c029', (('oracle-42_E57B', 'oracle-27.woff2', 2, None), ('bronze-32_E47A', 'bronze-34.woff2', 1, None), ('seal-27_8C50', 'seal-30.woff2', 0, None), ('clerical-92_E2D3', 'clerical-47.woff2', 2, None))))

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
    write_or_check(ROOT / "assets/glyphs/batch/curated-remaining28-c-sources.json", manifest_data, args.check)
    print("PASS" if args.check else "Generated", len(glyphs), "exact archive witnesses (untouched JGW originals and pinned-font outlines)")


if __name__ == "__main__":
    main()
