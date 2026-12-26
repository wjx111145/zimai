#!/usr/bin/env python3
"""Export only the verified historical glyphs for 工、豆、爵、巾、玉、帚.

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
UPSTREAM_FONT_BLOBS = {'bronze-2.woff2': 'e657946818be553a7c0afb905ae10955ece2a9eb', 'seal-1.woff2': 'a0aaa2532cc73edf93746f38a71b0d29522250a1', 'clerical-4.woff2': '33b1f67a8a963d2f1116c872a135b2ccb0f19493', 'bronze-1.woff2': '5982fddf558cc5199e99d1c25b512cc9b6bba8bf', 'clerical-2.woff2': 'c2f02edc65830c83a9343f2ba75b64f9b75decbe', 'bronze-5.woff2': 'cef1647615efb008f01a5faa78d7eda3f8d5bfae', 'seal-2.woff2': 'eceb369bf3baf317c00f98f2b8d5fe4f53f22d40', 'clerical-7.woff2': '6aa9257a9af96e112855cb9603dce13503c551d4', 'bronze-4.woff2': 'f53e8a41242268aab893bdd2eb5bd374a8670859', 'clerical-6.woff2': '8fe4eede9ef76c139c9fcaf0a1c847c0a889bad4', 'bronze-12.woff2': '2d3ad096684e79880038a8e10f59f51508796e39', 'seal-6.woff2': 'a6ae0eae12fb82eca27903d7cb30d9241a31be92', 'clerical-16.woff2': '29ebbfbf23b98168dd615eeb5372f856a3e20b91', 'bronze-13.woff2': 'c0fc07216faa28a2c303578092a1098d0f5b27d3', 'clerical-18.woff2': '93659f2e242cb10ee827cb13606aa338df55abeb'}
START = "// BEGIN GENERATED CURATED OBJECTS EVE FIRST"
END = "// END GENERATED CURATED OBJECTS EVE FIRST"
RECORDS = (('work', '工', 'c010', '0341', 'dc4334b9de4eb2ca51889d2ebc0d06700cbfce6e', (('bronze-32_E27D', 'bronze-2.woff2'), ('seal-27_5DE5', 'seal-1.woff2'), ('clerical-92_E183', 'clerical-4.woff2'))), ('food-vessel', '豆', 'c029', '0362', 'e743ef0f3c0acf370d8690d2441c08f6905bbcd6', (('bronze-32_E463', 'bronze-1.woff2'), ('seal-27_8C46', 'seal-1.woff2'), ('clerical-92_E2C6', 'clerical-2.woff2'))), ('wine-vessel', '爵', 'c019', '0390', 'adae41c364713b6131d32df3e9006f5331590ebc', (('bronze-32_E68C', 'bronze-5.woff2'), ('seal-27_7235', 'seal-2.woff2'), ('clerical-92_E3E0', 'clerical-7.woff2'))), ('cloth', '巾', 'c010', '0580', '9a162018df852b98d4daa88af4101b734fb4772c', (('bronze-32_F69C', 'bronze-4.woff2'), ('seal-27_5DFE', 'seal-2.woff2'), ('clerical-92_F4BE', 'clerical-6.woff2'))), ('jade', '玉', 'c019', '0032', '2dc75f0af73ee7cfebf244a02794f455086790f4', (('bronze-31_E21C', 'bronze-12.woff2'), ('seal-27_7389', 'seal-6.woff2'), ('clerical-91_E18E', 'clerical-16.woff2'))), ('broom', '帚', 'c010', '0581', '75ba90b4e4c73d94ed779da059b6c84a718354e8', (('bronze-32_F6B4', 'bronze-13.woff2'), ('seal-27_5E1A', 'seal-6.woff2'), ('clerical-92_F510', 'clerical-18.woff2'))))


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
            require(row[6].startswith(("https://www.zdic.net/","https://xiaoxue.iis.sinica.edu.tw/")), f"Unexpected later source: {witness}")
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
                "source": f"汉典字形资料 · {citation} · 字形 {row[5]}；由已核验字体轮廓导出（識印固定版本 {ATLAS}，{filename}，slot 0），非原始图档",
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
    write_or_check(ROOT / "assets/glyphs/batch/curated-objects-eve-sources.json", manifest_data, args.check)
    print("PASS" if args.check else "Generated", len(glyphs), "exact archive witnesses (6 untouched JGW originals, 18 pinned-font outlines)")


if __name__ == "__main__":
    main()
