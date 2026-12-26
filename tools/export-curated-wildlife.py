#!/usr/bin/env python3
"""Export only the verified historical glyphs for 犬、鹿、象、龜.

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
UPSTREAM_FONT_BLOBS = {
    "bronze-9.woff2": "059c4f4ea9d5f1e93614399e586ce6919ec03725",
    "seal-4.woff2": "f658aab82b68e2a1f86e4d97b842e7bbcbc6699c",
    "clerical-13.woff2": "bdac1bc86fd5f1d65819c2c5db664c7b315afede",
    "bronze-37.woff2": "4ae1c9d023e8c16ac9e1c6b220410bb6dd9e28d4",
    "seal-33.woff2": "3b6fe4811ff9594b911be1967a8acfdc33fba57e",
    "clerical-51.woff2": "2976f3198f2504fd4bb395460f2cc5679bf91144",
    "bronze-35.woff2": "a2fe32ec58506de54c7141f430c224184173f9a0",
    "seal-31.woff2": "03016553fdd387dd93d4e87baf7005cf2215053e",
    "clerical-48.woff2": "b3ba3af9beddce1336948f8a304057e710b035ba",
    "bronze-5.woff2": "cef1647615efb008f01a5faa78d7eda3f8d5bfae",
    "seal-3.woff2": "bce1f07e160aad7675aa914d329833e86d7ffbe0",
    "clerical-8.woff2": "abbed311e6e4d84fb69af8d5ac5787f506b7e3e2"
}
START = "// BEGIN GENERATED CURATED WILDLIFE GLYPHS (tools/export-curated-wildlife.py)"
END = "// END GENERATED CURATED WILDLIFE GLYPHS"
RECORDS = (
    ("dog", "犬", "c019", "0720", "7ef69182e9f440a5fe826af52d1fd478534e3094", (
        ("bronze-33_E912", "bronze-7.woff2"), ("seal-27_72AC", "seal-4.woff2"), ("clerical-93_E8A4", "clerical-10.woff2"))),
    ("deer", "鹿", "c036", "0710", "1258b237459e9f52dc8237931fdffa09662308b0", (
        ("bronze-33_E8F0", "bronze-5.woff2"), ("seal-27_9E7F", "seal-3.woff2"), ("clerical-93_E856", "clerical-8.woff2"))),
    ("elephant", "象", "c029", "0701", "730e06db3d832a3d0c10f24a7fe9c1bb66d9b4c9", (
        ("bronze-33_E87E", "bronze-10.woff2"), ("seal-27_8C61", "seal-5.woff2"), ("clerical-93_E747", "clerical-14.woff2"))),
    ("turtle", "龜", "c037", "0962", "ef6b8518f667bd5d23aa993de289c0722193bfbf", (
        ("bronze-33_F80A", "bronze-39.woff2"), ("seal-27_9F9C", "seal-36.woff2"), ("clerical-94_E480", "clerical-54.woff2"))),
)
UPSTREAM_FONT_BLOBS.update({
"bronze-7.woff2":"2483de778ef1167cf7ddeb09de680995ba2d0dab","clerical-10.woff2":"1ce6612d5ac33aa80b9d088392ae925de679ddb4",
"bronze-10.woff2":"13188351737e6899114a6bc4de3e387dc6f1531e","seal-5.woff2":"cd78d69e5f90cfc27fd0a938a33688f781f92db9","clerical-14.woff2":"3ffd15ab145230e6d7609852507f4035c585e3f8",
"bronze-39.woff2":"54741d20efc9aa1b77088d9bbd82fe4ee2e346b2","seal-36.woff2":"bd87713e3ea3b02ac55e7d895df253426599437a","clerical-54.woff2":"878b71fe93d0aae38c6f680c0af22d7c08d12629",
})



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


def export_outline(path, digest, char):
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
        for period, (witness, filename) in enumerate(later, 1):
            row = by_id[witness]
            require(row[1] == period and row[8] == "CC0-1.0", f"Incorrect later period or license: {witness}")
            require(row[6].startswith(("https://www.zdic.net/", "https://xiaoxue.iis.sinica.edu.tw/")), f"Unexpected later source: {witness}")
            require(not row[7], f"Prefer the independent archive image over font export: {witness}")
            require(slots[char][witness] == 0, f"Witness not verified at slot 0: {witness}")
            require(sum(1 for candidate, slot in slots[char].items()
                        if candidate.startswith(PERIODS[period] + "-") and slot == 0) == 1,
                    f"Ambiguous default glyph: {witness}")
            require(filename.startswith(PERIODS[period] + "-") and filename in hashes,
                    f"Mismatched font period: {filename}")
            font_path = ROOT / "archive/typography" / filename
            exported, glyph_name, viewbox = export_outline(font_path, hashes[filename], char)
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
                "source": f"档案材料 · {citation} · 字形 {row[5]}；由已核验字体轮廓导出（識印固定版本 {ATLAS}，{filename}，slot 0）",
                "url": row[6], "license": "CC0 1.0", "assetSource": font_url,
                "alt": f"{citation} 中「{char}」的{SCRIPTS[period]}字形，由已核验字体轮廓导出",
                "witnessId": witness,
            }
            provenance[key] = {"character": char, "chunk": chunk, "period": period, "witnessId": witness,
                               "sourceUrl": row[6], "license": row[8], "image": image,
                               "font": str(font_path.relative_to(ROOT)), "fontSha256": hashes[filename],
                               "fontUrl": font_url, "fontGitBlob": UPSTREAM_FONT_BLOBS[filename], "slot": 0, "glyphName": glyph_name,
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
    write_or_check(ROOT / "assets/glyphs/batch/curated-wildlife-sources.json", manifest_data, args.check)
    print("PASS" if args.check else "Generated", len(glyphs), "exact archive witnesses (4 untouched JGW originals, 12 pinned-font outlines)")


if __name__ == "__main__":
    main()
