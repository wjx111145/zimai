"""Build the offline character archive from local, licensed source snapshots."""

import argparse
from collections import Counter, defaultdict
import hashlib
import json
from pathlib import Path, PurePosixPath
import re
import sys
from urllib.parse import quote, urlsplit
import zipfile


PERIODS = ("oracle", "bronze", "seal", "clerical")
CHUNK_SIZE = 256
SOURCE_IMAGES = Path("archive/illustrations/cc0/source-images.json")
SOURCE_IDS = {
    "www.zdic.net": "zdic",
    "xiaoxue.iis.sinica.edu.tw": "xiaoxuetang",
}
SOURCES = {
    "zdic": {
        "name": "汉典 · 书法字形",
        "url": "https://www.zdic.net/",
        "rights": "CC0-1.0",
        "termsUrl": "https://www.zdic.net/terms/",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    },
    "xiaoxuetang": {
        "name": "中央研究院 · 小學堂",
        "url": "https://xiaoxue.iis.sinica.edu.tw/",
        "rights": "CC0-1.0",
        "termsUrl": "https://xiaoxue.iis.sinica.edu.tw/License/License",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    },
    "jgw": {
        "name": "Oracle Bone Glyphs: Parametric Vector Dataset (v0.3)",
        "authors": "Qing-sheng Li and Yu-lin Bian",
        "year": 2026,
        "url": "https://github.com/aylqs2025/oracle-bone-jgw-1203/tree/v0.3",
        "recordUrl": "https://zenodo.org/records/22467946",
        "doi": "10.5281/zenodo.22467946",
        "rights": "CC-BY-4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "localCredit": "archive/illustrations/jgw-1203/LICENSE-DATA.txt",
        "changes": "SVG 文件原样复制",
    },
    "unihan": {
        "name": "Unicode 17.0.0 · Unihan / CJKRadicals",
        "url": "https://www.unicode.org/reports/tr38/",
        "rights": "Unicode-3.0",
        "licenseUrl": "https://www.unicode.org/license.txt",
        "localCredit": "archive/UNICODE-LICENSE.txt",
    },
}


def sha256(data):
    return hashlib.sha256(data).hexdigest()


def unihan_property(archive, filename, property_name):
    with archive.open(filename) as data:
        for raw_line in data:
            columns = raw_line.decode("utf-8").rstrip("\r\n").split("\t")
            if len(columns) == 3 and columns[1] == property_name:
                codepoint, _, value = columns
                yield chr(int(codepoint[2:], 16)), value


def read_unicode_data(folder):
    radical_text = (folder / "CJKRadicals.txt").read_text(encoding="utf-8")
    version_match = re.search(r"^# CJKRadicals-([\d.]+)\.txt", radical_text, re.M)
    if not version_match:
        raise ValueError("CJKRadicals.txt lacks its Unicode version header")
    version = version_match[1]
    with zipfile.ZipFile(folder / "Unihan.zip") as archive:
        with archive.open("Unihan_IRGSources.txt") as data:
            unihan_header = [data.readline() for _ in range(6)]
        if f"# Unicode Version {version}".encode() not in [line.strip() for line in unihan_header]:
            raise ValueError("Unihan.zip and CJKRadicals.txt must use the same Unicode version")
        readings = dict(unihan_property(archive, "Unihan_Readings.txt", "kMandarin"))
        numbers = {
            character: int(re.match(r"\d+", values)[0])
            for character, values in unihan_property(archive, "Unihan_IRGSources.txt", "kRSUnicode")
        }
        variants = defaultdict(list)
        for number, prop in enumerate(("kTraditionalVariant", "kSimplifiedVariant", "kZVariant")):
            for character, values in unihan_property(archive, "Unihan_Variants.txt", prop):
                for codepoint in re.findall(r"U\+([\dA-F]+)", values):
                    target = chr(int(codepoint, 16))
                    if target != character:
                        variants[character].append([number, target])
    radicals = {}
    for line in radical_text.splitlines():
        if not line.strip() or line.startswith("#"):
            continue
        number, _, label = (column.strip() for column in line.split(";"))
        if number.isdecimal():
            radicals[int(number)] = chr(int(label, 16))
    if set(radicals) != set(range(1, 215)):
        raise ValueError("Expected all 214 canonical radicals in CJKRadicals.txt")
    return version, numbers, readings, sorted(radicals.items()), variants


def load_local_svg_paths(project):
    """Use existing site assets only when they match a source snapshot checksum."""
    paths = {}
    for path in sorted(project.glob("assets/glyphs/**/*.svg")):
        paths.setdefault(sha256(path.read_bytes()), path.relative_to(project).as_posix())
    return paths


def source_record(row):
    if row["license"] == "CC-BY-4.0":
        source_release = row["mirror_url"].replace("/tree/", "/blob/", 1)
        return "jgw", f"{source_release}/{quote(row['source_path'])}"
    url = row["source_page_url"]
    source = SOURCE_IDS[urlsplit(url).hostname]
    if source == "xiaoxuetang":
        fontcode = quote(row["source_id"].replace("_", "."), safe=".")
        url = f"https://xiaoxue.iis.sinica.edu.tw/char/?fontcode={fontcode}"
    return source, url


def paper_image(row, paper, paper_members):
    source_path = PurePosixPath(row["source_path"])
    if source_path.parent.as_posix() != "data/svg_polyline" or source_path.suffix != ".svg":
        raise ValueError(f"Unexpected SVG path in JGW snapshot: {source_path}")
    data = paper.read(paper_members[source_path.as_posix()])
    if sha256(data) != row["source_sha256"]:
        raise ValueError(f"JGW source checksum mismatch: {source_path}")
    return Path("archive/illustrations/jgw-1203") / source_path.name, data


def collect_records(snapshot, paper, project, radicals):
    witnesses = defaultdict(dict)
    unidentified = []
    files = {}
    sources = Counter()
    exclusions = Counter()
    latest = ""
    existing_svg = load_local_svg_paths(project)
    supplemental_svg = {
        sha256(path.read_bytes()): path
        for path in sorted(snapshot.glob("*.svg"))
    }
    with (project / SOURCE_IMAGES).open(encoding="utf-8") as manifest:
        supplemental_images = json.load(manifest)
    paper_members = {name.split("/", 1)[1]: name for name in paper.namelist() if "/" in name}
    files[Path(SOURCES["jgw"]["localCredit"])] = paper.read(paper_members["LICENSE-DATA"])

    for period, script in enumerate(PERIODS):
        with (snapshot / f"{script}.jsonl").open(encoding="utf-8") as lines:
            for line in lines:
                row = json.loads(line)
                path = PurePosixPath(row["path"])
                if len(path.parts) != 3 or path.parts[:2] != ("glyphs", script):
                    exclusions["alternatePaths"] += 1
                    continue
                rights = row["license"]
                is_paper = rights == "CC-BY-4.0" and script == "oracle"
                if rights != "CC0-1.0" and not is_paper:
                    exclusions["outsideRightsScope"] += 1
                    continue
                character = row.get("modern_char", "")
                if character not in radicals and not is_paper:
                    exclusions["unindexedCC0Rows"] += 1
                    continue
                source, url = source_record(row)
                source_id = row["source_id"]
                source_book = row.get("source_book", "")
                source_number = row.get("source_number", "")
                local_image = ""
                if is_paper:
                    local_path, data = paper_image(row, paper, paper_members)
                    files[local_path] = data
                    local_image = local_path.as_posix()
                else:
                    local_image = existing_svg.get(row["sha256"], "")
                    local_image = local_image or existing_svg.get(row["source_sha256"], "")
                    if not local_image and row["sha256"] in supplemental_svg:
                        local_path = Path("archive/illustrations/cc0") / f"{script}-{source}-{source_id}.svg"
                        files[local_path] = supplemental_svg[row["sha256"]].read_bytes()
                        local_image = local_path.as_posix()
                    image_key = f"{script}-{source}-{source_id}"
                    if not local_image and image_key in supplemental_images:
                        image = supplemental_images[image_key]
                        local_path = SOURCE_IMAGES.parent / f"{image_key}.png"
                        if url != image["sourcePage"] or sha256((project / local_path).read_bytes()) != image["sha256"]:
                            raise ValueError(f"Supplemental source image mismatch: {image_key}")
                        local_image = local_path.as_posix()
                witness_id = f"{script}-{source_id}"
                witness = [
                    witness_id, period, source_book, source_number, row.get("period", ""),
                    source_id, url, local_image, rights,
                ]
                if character not in radicals:
                    unidentified.append(witness)
                    continue
                if row.get("unicode") and ord(character) != int(row["unicode"], 16):
                    raise ValueError(f"Code point mismatch in {character} witness {witness_id}")
                previous = witnesses[character].get(witness_id)
                if previous is not None:
                    if previous != witness:
                        raise ValueError(f"Conflicting duplicates for {character} witness {witness_id}")
                    exclusions["duplicates"] += 1
                    continue
                witnesses[character][witness_id] = witness
                sources[source] += 1
                latest = max(latest, row.get("retrieved_at", ""))

    return witnesses, unidentified, files, sources, exclusions, latest


def encode(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"))


def build_archive(snapshot, unicode_data, jgw, project):
    version, numbers, readings, radical_labels, variants = read_unicode_data(unicode_data)
    with zipfile.ZipFile(jgw) as source_archive:
        witnesses, unidentified, files, sources, exclusions, latest = collect_records(
            snapshot, source_archive, project, numbers
        )
    rows = []
    shards = defaultdict(dict)
    period_counts = [0] * len(PERIODS)
    local_witness_count = illustrated_head_count = material_ref_count = 0
    for index, (character, records) in enumerate(sorted(witnesses.items())):
        chunk = f"c{index // CHUNK_SIZE:03d}"
        head_witnesses = list(records.values())
        thumbnail = next((item[7] for item in head_witnesses if item[7]), "")
        periods_present = {item[1] for item in head_witnesses}
        material_refs = [[item[0], item[3], item[2]] for item in head_witnesses if item[2] or item[3]]
        row = [
            character, numbers[character], readings.get(character, ""),
            sum(1 << period for period in periods_present), len(head_witnesses),
            chunk, thumbnail, material_refs,
        ]
        related = [pair for pair in variants.get(character, []) if pair[1] in witnesses]
        if related:
            row.append(related)
        rows.append(row)
        shards[chunk][character] = head_witnesses
        material_ref_count += len(material_refs)
        illustrated_head_count += bool(thumbnail)
        for item in head_witnesses:
            period_counts[item[1]] += 1
            local_witness_count += bool(item[7])

    meta = {
        "headCount": len(rows),
        "witnessCount": sum(period_counts),
        "illustratedHeadCount": illustrated_head_count,
        "localWitnessCount": local_witness_count,
        "periodCounts": period_counts,
        "sourceCounts": dict(sorted(sources.items())),
        "materialRefCount": material_ref_count,
        "variantLinkCount": sum(len(row[8]) for row in rows if len(row) > 8),
        "chunkCount": len(shards),
        "unicodeVersion": version,
        "latestSnapshotDate": latest[:10],
        "radicals": radical_labels,
        "sources": SOURCES,
        "unidentifiedWitnesses": unidentified,
        "excludedSnapshotRows": dict(sorted(exclusions.items())),
    }
    for chunk, characters in shards.items():
        payload = ",\n".join(f"{encode(character)}:{encode(records)}" for character, records in characters.items())
        script = "window.ZimaiArchiveShards ??= {};\n" + f"window.ZimaiArchiveShards[{encode(chunk)}] = {{\n{payload}\n}};\n"
        files[Path(f"archive/shards/{chunk}.js")] = script.encode("utf-8")
    row_payload = ",\n".join(map(encode, rows))
    script = f'window.ZimaiArchiveIndex = {{"rows":[\n{row_payload}\n],"meta":{encode(meta)}}};\n'
    files[Path("archive/index.js")] = script.encode("utf-8")
    return files, meta


def matches_output(path, data):
    if not path.is_file():
        return False
    existing = path.read_bytes()
    if path.suffix in {".js", ".txt"}:
        return existing.replace(b"\r\n", b"\n") == data.replace(b"\r\n", b"\n")
    return existing == data


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--glyphs", type=Path, required=True, help="Directory with the four JSONL snapshots")
    parser.add_argument("--unicode", type=Path, required=True, help="Directory with Unihan.zip and CJKRadicals.txt")
    parser.add_argument("--jgw", type=Path, required=True, help="ZIP with the v0.3 JGW polyline vectors")
    parser.add_argument("--project", type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument("--check", action="store_true", help="Verify existing outputs without writing files")
    args = parser.parse_args()
    files, meta = build_archive(args.glyphs, args.unicode, args.jgw, args.project)
    changes = []
    for relative_path, data in files.items():
        path = args.project / relative_path
        if matches_output(path, data):
            continue
        if args.check:
            changes.append(relative_path.as_posix())
        else:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(data)
    if changes:
        print(f"{len(changes)} missing or outdated files: {', '.join(changes[:10])}", file=sys.stderr)
        return 1
    print(
        f'{meta["headCount"]} heads, {meta["witnessCount"]} witnesses, '
        f'{meta["illustratedHeadCount"]} illustrated heads, {meta["chunkCount"]} chunks'
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
