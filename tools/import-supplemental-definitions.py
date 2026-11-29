"""Extract short, source-linked glosses from original Kangxi dictionary entries."""

import argparse
from collections import defaultdict
import gzip
from hashlib import sha256
from html import unescape
import json
from pathlib import Path
import re
import struct
import tarfile
from xml.etree import ElementTree
from zipfile import ZipFile


SITE = Path(__file__).resolve().parent.parent
KANGXI_COMMIT = "40f3e0d1b543c8d51af25a62f89c8108e8bf55fb"
WILES_SHA256 = "118961575d7b356bdab7201e72419f41221da8ea45551200654e601a8a94fda0"
KANGXI_SHA256 = "046e656c77a832f718da8e2db0759ca31cb7cb3a4b4407eb960f9f3841660420"
HAN = r"[\u3400-\u9fff\uf900-\ufaff\U00020000-\U000323af]"
XLSX_NS = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"
SCAN = re.compile(
    r"《康熙字典》〈([^〈〉]+)〉【([^【】]+)】\s*頁(\d+)第(\d+)"
)
BOOK = re.compile(r"【([^】]+)】")
START_BOOKS = re.compile(r"^(?:(?:又[，、]?)?【[^】]+】)+")
MEANING = re.compile(
    r"(?:也|貌|皃|屬|之類|之長|總名)$|"
    r"(?:人|官|鳥|獸|蟲|魚|蛇|木|草|菜|果|水|泉|縣|國|郡|邑|州|地|"
    r"山|嶺|寺|城|星|器|物|馬|牛|羊|姓|氏|里|樹|竹|藥)名(?:$|[，、：])|"
    r"(?:曰(?![：:])|謂之|可(?:以)?[爲為])|^(?:姓|複姓|姓也|同姓)$"
)
READING = re.compile(r"(?:切|反)(?:$|[，、。]|【)|^(?:並|倂|𠀤|竝|亦|又)?音.?$|"
                     r"^(?:讀若|讀如|音同|同音|叶音|叶|平聲|去聲|上聲|入聲)")
GRAPH_ONLY = re.compile(
    rf"^(?:(?:古文|古作|本字|本作|通作|或作|亦作|別作|俗作|俗字|訛字|省作|篆作|"
    rf"隷作|隸作|古字|譌作|譌字|正作|當作|上同|下同|俗|古|同|與|从|從|"
    rf"說文闕|字書無|象形|會意|六書|義同|義並同|形誤)|"
    rf"{HAN}之(?:古文|俗字|訛字|正字|異體))"
)
REFERENCE_ONLY = re.compile(r"^[○〇◎]*(?:註|注|詳|按|案|考|謹|見|已詳|參見)|"
                           r"(?:本字|俗字|之訛|之譌)(?:也)?$")
SHAPE_COMMENT = re.compile(r"(?:象形|形聲|象尾|省形|字从|字從|从某|從某|諧聲|以.爲聲)")
HISTORIC_SPELLING = re.compile(rf"^本作{HAN}[，、](.+)$")
VARIANT = re.compile(
    rf"^(?:(?:古文|本作|同|通作|俗作|正作|一作)({HAN})(?:字)?|"
    rf"與({HAN})(?:通|同)|({HAN})(?:本字|俗字|古文|古字))$"
)
CHECKED_EXCERPTS = {
    "㐁": "以舌鉤取也。【說文】舌貌。",
    "月": "【說文】闕也。太隂之精。",
    "雪": "【說文】本作䨮。凝雨。【元命包】隂凝爲雪。",
    "龍": "【說文】龍，鱗蟲之長，能幽能明，能細能巨，能短能長，春分而登天，秋分而潛淵。",
}
MIT = """MIT License

Copyright (c) 2021 Samson Hoi

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE."""


def read_kangxi(path):
    """Read the original head, source path, and entry columns from the sheet."""
    by_head = defaultdict(list)
    with ZipFile(path) as workbook:
        strings = ElementTree.fromstring(workbook.read("xl/sharedStrings.xml"))
        shared = ["".join(item.itertext()) for item in strings]
        with workbook.open("xl/worksheets/sheet1.xml") as xml:
            for _, element in ElementTree.iterparse(xml, events=("end",)):
                if element.tag != f"{XLSX_NS}row":
                    continue
                cells = {cell.attrib["r"][0]: shared[int(cell[0].text)]
                         for cell in element if cell.get("t") == "s" and len(cell)}
                head, section, definition = (cells.get(key, "") for key in "ACH")
                if re.fullmatch(HAN, head) and definition.strip():
                    item = (section.strip(), definition.strip())
                    if item not in by_head[head]:
                        by_head[head].append(item)
                element.clear()
    return by_head


def read_scans(path):
    """Collect facsimile page positions from Simon Wiles's StarDict edition."""
    scans = {}
    base = "stardict-kangxizidian/kangxizidian"
    with tarfile.open(path, "r:bz2") as archive:
        index = archive.extractfile(f"{base}.idx").read()
        entries = gzip.decompress(archive.extractfile(f"{base}.dict.dz").read())
    cursor = 0
    while cursor < len(index):
        end = index.index(0, cursor)
        head = index[cursor:end].decode("utf-8")
        start, length = struct.unpack_from("!II", index, end + 1)
        html = entries[start:start + length].decode("utf-8")
        scans[head] = [match.groups() for match in SCAN.finditer(html)]
        cursor = end + 9
    return scans


def read_traditional_forms(path):
    forms = {}
    with ZipFile(path) as archive:
        with archive.open("Unihan_Variants.txt") as source:
            for line in source:
                columns = line.decode("utf-8").strip().split("\t")
                if len(columns) != 3 or columns[1] != "kTraditionalVariant":
                    continue
                original, _, targets = columns
                if re.fullmatch(r"U\+[0-9A-F]+", targets):
                    forms[chr(int(original[2:], 16))] = chr(int(targets[2:], 16))
    return forms


def excerpt(character, definition):
    definition = re.split(r"<hr\b", definition, maxsplit=1, flags=re.I)[0]
    definition = re.sub(r"<[^>]+>", "", unescape(definition))
    definition = re.sub(r"^\s*〔古文〕[^【]+", "", definition)
    if (checked := CHECKED_EXCERPTS.get(character)) and checked in definition:
        return checked, []
    variants = []
    for sentence in re.split(r"[。；\u3000\r\n]+", definition):
        sentence = sentence.strip(" 、，")
        if not sentence:
            continue
        quote = START_BOOKS.match(sentence)
        prefix = "".join(f"【{source}】" for source in BOOK.findall(quote[0])) if quote else ""
        text = sentence[quote.end():] if quote else sentence
        text = text.removeprefix("又").lstrip("，、")
        alternate = VARIANT.fullmatch(text)
        if alternate:
            variants.append((f"{prefix}{text}。", next(group for group in alternate.groups() if group)))
            continue
        if not text or len(text) > 105 or BOOK.search(text):
            continue
        if REFERENCE_ONLY.search(text) or READING.search(text) or SHAPE_COMMENT.search(text):
            continue
        past_form = HISTORIC_SPELLING.fullmatch(text)
        if not past_form and GRAPH_ONLY.search(text):
            continue
        meaning = past_form[1] if past_form else text
        if MEANING.search(meaning):
            return f"{prefix}{text}。", variants
        # These short glosses may use a comma between equivalent clauses.
        if "，" in meaning:
            head, tail = meaning.split("，", 1)
            if MEANING.search(head) and tail:
                return f"{prefix}{text}。", variants
    return "", variants


def scan_for(section, scans):
    matching = []
    for item in scans:
        volume, radical, _, _ = item
        heading = "".join(f"【{part}】" for part in volume.split())
        if section == f"{heading}【{radical}】":
            matching.append(item)
    if not matching:
        return section.replace("】【", "·").strip("【】"), (
            f"https://github.com/samsonhoi/kangxi-dictionary/tree/{KANGXI_COMMIT}"
        )
    volume, radical, page, position = matching[0]
    return (f"{volume}·{radical.replace('字部', '部')}·第{int(page)}页第{int(position)}字",
            f"https://www.kangxizidian.com/kangxi/{int(page):04d}.gif")


def build(heads, dictionary, scans, traditional):
    definitions = {}
    cross_references = defaultdict(list)
    for head, rows in dictionary.items():
        for section, raw in rows:
            text, variants = excerpt(head, raw)
            location, url = scan_for(section, scans.get(head, []))
            if text and head not in definitions:
                definitions[head] = [text, "《康熙字典》", location, url]
            for note, target in variants:
                cross_references[head].append((note, target, location, url))

    output = {}
    counts = defaultdict(int)
    for head in heads:
        if head in definitions:
            output[head] = [definitions[head]]
            counts["direct gloss"] += 1
            continue
        references = cross_references.get(head, [])
        targets = {item[1] for item in references}
        if len(targets) == 1 and targets <= definitions.keys():
            note, target, location, url = references[0]
            text, label, target_location, target_url = definitions[target]
            output[head] = [[note, label, f"字书互见「{target}」·{location}", url],
                            [text, f"《康熙字典》「{target}」条",
                             f"据互见字「{target}」释义·{target_location}", target_url]]
            counts["Kangxi cross-reference"] += 1
            continue
        target = traditional.get(head)
        if head not in dictionary and target in definitions:
            text, _, location, url = definitions[target]
            output[head] = [[text, f"《康熙字典》繁体「{target}」条",
                             f"Unihan 繁体对应「{target}」·{location}", url]]
            counts["Unihan traditional form"] += 1
    return output, counts


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--kangxi", required=True, type=Path)
    parser.add_argument("--scans", required=True, type=Path)
    parser.add_argument("--unihan", required=True, type=Path)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    for path, expected in ((args.kangxi, KANGXI_SHA256), (args.scans, WILES_SHA256)):
        if sha256(path.read_bytes()).hexdigest() != expected:
            parser.error(f"Unexpected source snapshot for {path}")
    archive = SITE / "archive"
    original_index = (archive / "index.js").read_text(encoding="utf-8")
    head_rows = json.loads(original_index.split(" = ", 1)[1].strip().removesuffix(";"))["rows"]
    heads = [row[0] for row in head_rows]
    dictionary = read_kangxi(args.kangxi)
    scans = read_scans(args.scans)
    result, counts = build(heads, dictionary, scans, read_traditional_forms(args.unihan))
    rows = ",\n".join(f"{json.dumps(head, ensure_ascii=False)}:{json.dumps(values, ensure_ascii=False)}"
                       for head, values in result.items())
    content = (
        "/* Generated by tools/import-supplemental-definitions.py.\n"
        f"Gloss excerpts: https://github.com/samsonhoi/kangxi-dictionary/tree/{KANGXI_COMMIT}\n"
        "Facsimile locations: https://simonwiles.net/projects/kangxi-zidian/\n"
        "Traditional form pointers: Unicode Unihan, see archive/UNICODE-LICENSE.txt.\n\n"
        f"{MIT}\n*/\n"
        "window.ZimaiArchiveSupplementalDefinitions = {\n" + rows + "\n};\n"
    ).encode("utf-8")
    output_path = archive / "supplemental-definitions.js"
    if args.check:
        if not output_path.is_file() or output_path.read_bytes() != content:
            raise SystemExit("Supplemental definitions differ from generated output")
    else:
        output_path.write_bytes(content)
    print(f"{len(result):,}/{len(heads):,} heads with sourced glosses")
    print(f"{len(set(heads) & dictionary.keys()):,} exact head matches in the source")
    print(dict(counts))


if __name__ == "__main__":
    main()
