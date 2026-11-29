"""Build the original-language Mandarin definitions from the official MOE release."""

import argparse
from collections import Counter
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
import re
import xml.etree.ElementTree as ET
from zipfile import ZipFile


VERSION = "2015_20260929"
WORKBOOK = f"dict_revised_{VERSION}.xlsx"
WORKBOOK_ZIP_SHA256 = "65a24fff76d0fbfa078541f39761bb9f302bdf7ad6bb48be4ce1052d1b49f609"
GUIDE_SHA256 = "0854656a196d3f2583f1e931c3cb4f2d0d7821dacb2d6b80ee5fc9d0563b86b9"
SPREADSHEET = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"
STRING_ESCAPE = re.compile(r"_x([0-9a-fA-F]{4})_")
UNRESOLVED_GLYPH = re.compile(r"[\ue000-\uf8ff\U000f0000-\U0010fffd\ufffd]")
CROSS_REFERENCE = re.compile(
    r"(?:參見|見|同|通)「[^」]+」[一二三四五六七八九十0-9().（）]*(?:字|條|之異體字)?"
    r"|[（(][一二三四五六七八九十0-9]+[）)][一二三四五六七八九十0-9.．、]*(?:之)?"
    r"(?:又音|語音|讀音|變讀|變體|讀法|異讀|音)|同上"
)
LINE_LABEL = re.compile(r"^(?:\[[^\]\r\n]+\]\s*)?(?:[0-9]+[.．、]\s*)?")

# Independently worded from the cited studies and their historical sources.
CURATED = {
    "㐁": [{
        "text": "《说文解字》用㐁表示舌头的样子。《集韵》还记了席子、没有光泽和竹子表皮几项意思。",
        "label": "据教育部《異體字字典》㐁条",
        "url": "https://dict.variants.moe.edu.tw/dictView.jsp?ID=78524",
        "reading": "tiàn",
    }, {
        "text": "读 xī 时，㐁是“西”的一种写法。",
        "label": "据教育部《異體字字典》㐁条",
        "url": "https://dict.variants.moe.edu.tw/dictView.jsp?ID=78524",
        "reading": "xī",
    }],
    "㐭": [{
        "text": "㐭（lǐn）指储藏粮食的仓房。它是“廩”（简体“廪”）的古字。《说文解字》以㐭为字头，把廩列为它的异体。",
        "label": "据教育部《異體字字典》㐭条",
        "url": "https://dict.variants.moe.edu.tw/dictView.jsp?ID=57796",
        "reading": "lǐn",
    }],
    "㚕": [{
        "text": "㚕表示“大”。《说文解字》把字形里的“大”视为表义部件，把“弗”视为声符。",
        "label": "据教育部《異體字字典》㚕条",
        "url": "https://dict.variants.moe.edu.tw/dictView.jsp?ID=81970",
        "reading": "bì · fú",
    }],
}


def xml_elements(source, name):
    qualified_name = f"{SPREADSHEET}{name}"
    for _, element in ET.iterparse(source, events=("end",)):
        if element.tag == qualified_name:
            yield element
            element.clear()


def read_strings(source):
    return [
        STRING_ESCAPE.sub(lambda match: chr(int(match[1], 16)),
                          "".join(text.text or "" for text in entry.iter(f"{SPREADSHEET}t")))
        for entry in xml_elements(source, "si")
    ]


def read_cell(cell, strings):
    value = cell.findtext(f"{SPREADSHEET}v")
    if cell.get("t") == "s":
        return strings[int(value)]
    return value


def archive_heads(index_path):
    script = index_path.read_text(encoding="utf-8").strip()
    data = json.loads(script.removeprefix("window.ZimaiArchiveIndex = ").removesuffix(";"))
    return {row[0]: row[5] for row in data["rows"]}


def reference_only(meaning):
    lines = [LINE_LABEL.sub("", line.strip()) for line in meaning.splitlines()]
    phrases = [phrase.strip() for line in lines for phrase in line.split("。") if phrase.strip()]
    return bool(phrases) and all(CROSS_REFERENCE.fullmatch(phrase) for phrase in phrases)


def source_rows(source, heads):
    counts = Counter()
    records = []
    with ZipFile(BytesIO(source)) as package:
        workbook = package.read(WORKBOOK)
    with ZipFile(BytesIO(workbook)) as tables:
        with tables.open("xl/sharedStrings.xml") as stored_strings:
            strings = read_strings(stored_strings)
        with tables.open("xl/worksheets/sheet1.xml") as sheet:
            for row in xml_elements(sheet, "row"):
                cells = {cell.attrib["r"].rstrip("0123456789"): cell for cell in row}
                character = read_cell(cells["A"], strings)
                if character not in heads or character in CURATED:
                    continue
                entry = {column: read_cell(cell, strings) for column, cell in cells.items()}
                meaning = entry.get("P") or ""
                if not meaning.strip():
                    counts["无释义"] += 1
                    continue
                if (entry.get("R") or "").strip() == "異體字" or reference_only(meaning):
                    counts["只收互见"] += 1
                    continue
                if UNRESOLVED_GLYPH.search(meaning):
                    counts["专用区字形"] += 1
                    continue
                # Keep each chosen source row intact. The browser uses its complete 釋義 cell.
                records.append([entry.get(column) for column in "ABCDEFGHIJKLMNOPQR"])
    records.sort(key=lambda row: (row[0], int(row[7] or 0), row[3]))
    print(f"教育部 {len({row[0] for row in records}):,} 字 / {len(records):,} 条，字脉今释 {len(CURATED):,} 字。")
    print(f"已略过 {dict(counts)}。")
    return records


def script(rows, curated):
    data = ",\n".join(f"    {json.dumps(row, ensure_ascii=False, separators=(',', ':'))}" for row in rows)
    curated_data = json.dumps(curated, ensure_ascii=False, indent=2)
    return f'''// 中華民國教育部（Ministry of Education, R.O.C.）。《重編國語辭典修訂本》
// （版本編號：{VERSION}）網址：https://dict.revised.moe.edu.tw/
// CC BY-ND 3.0 臺灣 https://creativecommons.org/licenses/by-nd/3.0/tw/
// 教育部原始使用說明與資料版本見本目錄的 SOURCES.md。
// 本檔由 tools/import-modern-definitions.py 生成，保留來源選錄列的欄位原值。
(() => {{
  const source = 'https://dict.revised.moe.edu.tw/search.jsp?md=1&word=';
  const label = '中華民國教育部《重編國語辭典修訂本》';
  const definitions = Object.assign(Object.create(null), {curated_data});
  const rows = [
{data}
  ];
  for (const row of rows) {{
    const character = row[0];
    const reading = row[11];
    (definitions[character] ??= []).push({{
      text: row[15],
      label,
      url: `${{source}}${{encodeURIComponent(`=${{character}}`)}}`,
      reading,
    }});
  }}
  Object.assign(window.ZimaiModernDefinitions ??= Object.create(null), definitions);
}})();
'''.encode("utf-8")


def read_verified(path, expected_hash):
    data = path.read_bytes()
    if sha256(data).hexdigest() != expected_hash:
        raise SystemExit(f"文件校验值与原始快照不同：{path}")
    return data


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", required=True, type=Path, help=f"Original MOE ZIP ({VERSION})")
    parser.add_argument("--guide", required=True, type=Path, help="Original MOE public license PDF")
    parser.add_argument("--check", action="store_true", help="Verify files without writing them")
    args = parser.parse_args()
    archive = Path(__file__).resolve().parent.parent / "archive"
    guide = read_verified(args.guide, GUIDE_SHA256)
    heads = archive_heads(archive / "index.js")
    rows = source_rows(read_verified(args.source, WORKBOOK_ZIP_SHA256), heads)
    output = archive / "modern-definitions"
    chunks = {chunk: [] for chunk in sorted(set(heads.values()))}
    for row in rows:
        chunks[heads[row[0]]].append(row)
    files = {output / "MOE-usage.pdf": guide}
    for chunk, chunk_rows in chunks.items():
        curated = {character: records for character, records in CURATED.items() if heads[character] == chunk}
        files[output / f"{chunk}.js"] = script(chunk_rows, curated)
    for path, content in files.items():
        if args.check:
            if not path.is_file() or path.read_bytes() != content:
                raise SystemExit(f"尚未同步：{path}")
        else:
            path.parent.mkdir(exist_ok=True)
            path.write_bytes(content)
    print(f"已{'核对' if args.check else '生成'} {len(chunks)} 个今释分片。")


if __name__ == "__main__":
    main()
