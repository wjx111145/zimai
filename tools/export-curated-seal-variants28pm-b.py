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
UPSTREAM_FONT_BLOBS = {'oracle-32.woff2': 'b9caf61a08bdd3fd6180c6c1ccbb4f46cf0b3a04', 'bronze-41.woff2': 'b5e8e2afaa2c416145b0e150bb285a41788dc372', 'seal-37.woff2': 'aa2a6e4009506e1f3f86d71e2be5c1f3e5eacfc5', 'clerical-56.woff2': '4c4a167246cfcb9e05e92d76ac5c9749dcf089f5', 'oracle-17.woff2': '6736d274b0d5a608f23a8bb41641953e3bc2274c', 'bronze-19.woff2': 'a55c7e075b77aa06485a741f9e33e052d9ac16e4', 'seal-12.woff2': '497e6a7348be19799503e1e005d3581913bb7487', 'clerical-26.woff2': 'c5d2fcd7719cdccdb1fbba3144deeba6e3afb5fb', 'oracle-33.woff2': '455af3551b7b1f89343f752ab8942118cf4a1a03', 'bronze-43.woff2': '65f3f04062a9658e6f5cacbd085279ffd19016a5', 'seal-39.woff2': '1ee35688af4c6d3a1693a4a1d4d1110e4ec30735', 'clerical-57.woff2': 'dc62442c384c338021b772d81110f058b751ce87', 'bronze-42.woff2': '40bec78dee80bc82436d8f648e56da161966dc8f', 'seal-38.woff2': 'dacf4976e7c6cdb36956dcc1465d0da4a0495113', 'oracle-36.woff2': 'bbe54090a41c392d90fabf25fb912465ff4a1099', 'bronze-46.woff2': 'eeab10e808a912b4c0e93e31461c5f3cd322cdee', 'seal-42.woff2': 'bb73ed7dd5928acfb6c255886b0f144f1c52798b', 'clerical-61.woff2': 'c3e862a2f4926b73a2d55ab36569686b58be1da4'}
START = "// BEGIN GENERATED CURATED SEAL VARIANTS28PM B GLYPHS"
END = "// END GENERATED CURATED SEAL VARIANTS28PM B GLYPHS"
RECORDS = (('airy-corridor', '𡆨', 'c038', (('oracle-45_E915', 'oracle-32.woff2', 0, None), ('bronze-32_E8BE', 'bronze-41.woff2', 0, None), ('seal-27_826F', 'seal-37.woff2', 0, None), ('clerical-92_E585', 'clerical-56.woff2', 1, None))), ('flood-memory', '㫺', 'c000', (('oracle-42_EDC1', 'oracle-17.woff2', 0, None), ('bronze-32_EEB9', 'bronze-19.woff2', 1, None), ('seal-27_6614', 'seal-12.woff2', 0, None), ('clerical-92_EDCC', 'clerical-26.woff2', 2, None))), ('walk-toward', '𢓸', 'c039', (('oracle-41_E9B6', 'oracle-33.woff2', 0, None), ('bronze-31_E94B', 'bronze-43.woff2', 0, None), ('seal-27_5F80', 'seal-39.woff2', 0, None), ('clerical-91_EAA4', 'clerical-57.woff2', 1, None))), ('settled-home', '𡧡', 'c038', (('oracle-42_F1F0', 'oracle-32.woff2', 0, None), ('bronze-32_F3F3', 'bronze-42.woff2', 2, None), ('seal-27_5B9A', 'seal-38.woff2', 0, None), ('clerical-92_F1E3', 'clerical-56.woff2', 2, None))), ('official-hall', '𡧺', 'c038', (('oracle-43_F47A', 'oracle-32.woff2', 7, None), ('bronze-34_E3FE', 'bronze-42.woff2', 3, None), ('seal-27_5B98', 'seal-38.woff2', 0, None), ('clerical-94_EA45', 'clerical-56.woff2', 1, None))), ('serve-plate', '𦨕', 'c042', (('oracle-42_F736', 'oracle-36.woff2', 0, None), ('bronze-33_E3D7', 'bronze-46.woff2', 2, None), ('seal-27_670D', 'seal-42.woff2', 0, None), ('clerical-93_E27C', 'clerical-61.woff2', 2, None))))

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
    write_or_check(ROOT / "assets/glyphs/batch/curated-seal-variants28pm-b-sources.json", manifest_data, args.check)
    print("PASS" if args.check else "Generated", len(glyphs), "exact archive witnesses (untouched JGW originals and pinned-font outlines)")


if __name__ == "__main__":
    main()
