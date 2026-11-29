"""Import offline historical glosses from the licensed Shuowen.org data."""

import argparse
from collections import Counter, defaultdict
import json
from pathlib import Path
import subprocess


REPOSITORY = "https://github.com/shuowenjiezi/shuowen"
REVISION = "6553a350763ce4feca2c5d1cc2cad7e594dc2975"
SOURCE_URL = "https://www.shuowen.org/view/"
VOLUMES = ("", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二", "十三", "十四")
SENTENCE_ENDS = "。！？"
QUOTES = {"“": "”", "「": "」", "『": "』"}
FORM_CLAUSES = ("从", "從", "象形", "讀若", "读若", "讀與", "读与")
MISSING_TEXT = {"闕。", "阙。", "未詳。", "未详。"}


def source_sentences(text):
    start = 0
    closing_quotes = []
    for index, character in enumerate(text):
        if character in QUOTES:
            closing_quotes.append(QUOTES[character])
        elif closing_quotes and character == closing_quotes[-1]:
            closing_quotes.pop()

        ends_sentence = character in SENTENCE_ENDS or (
            character in QUOTES.values() and index > 0 and text[index - 1] in SENTENCE_ENDS
        )
        if not closing_quotes and ends_sentence:
            yield text[start:index + 1]
            start = index + 1

    if start < len(text):
        yield text[start:]


def excerpt(explanation, *, variant):
    # The source uses spans to style inline editorial readings in square brackets.
    text = explanation.replace("<span>", "").replace("</span>", "").strip()
    result = ""
    for sentence in source_sentences(text):
        clause = sentence.strip()
        if not clause:
            continue
        if clause in MISSING_TEXT or any(character in clause for character in "<>□�"):
            break
        if result and (variant or clause.startswith(FORM_CLAUSES) or "之屬皆" in clause):
            break
        if result and len(result) + len(sentence) > 72:
            break
        result += sentence

    if not variant and result.startswith(FORM_CLAUSES) and any(missing in text for missing in MISSING_TEXT):
        return ""
    return result.strip()


def section_label(record):
    volume = record["volume"]
    section = f"{record['radical']}部"
    return f"卷{VOLUMES[int(volume)]} · {section}" if volume else section


def build_records(archive_path, source_path):
    index_script = archive_path.read_text(encoding="utf-8").strip()
    archive = json.loads(index_script.removeprefix("window.ZimaiArchiveIndex = ").removesuffix(";"))
    archive_characters = {row[0] for row in archive["rows"]}
    records = defaultdict(list)
    primary_matches = set()
    variant_matches = set()
    skipped = Counter()

    for path in sorted((source_path / "data").glob("*.json"), key=lambda path: int(path.stem)):
        source = json.loads(path.read_text(encoding="utf-8-sig"))
        source_id = source["id"]
        if source_id != int(path.stem):
            raise ValueError(f"Source record {path} carries a different ID: {source_id}")

        section = section_label(source)
        for entry in (source, *source["variants"]):
            character = entry["wordhead"]
            if len(character) != 1 or character not in archive_characters:
                continue

            variant = entry is not source
            (variant_matches if variant else primary_matches).add(character)
            text = excerpt(entry["explanation"], variant=variant)
            if not text:
                skipped["重文" if variant else "字头"] += 1
                continue

            record = [character, text, f"{section} · 重文" if variant else section, source_id]
            if not any(prior[1:3] == record[1:3] for prior in records[character]):
                records[character].append(record)

    if not records:
        raise ValueError("No exact matches. Check the archive index and Shuowen.org snapshot paths.")
    print(f"档案 {len(archive_characters):,} 字，释文覆盖 {len(records):,} 字。")
    print(f"原字命中 {len(primary_matches):,}，单以重文命中 {len(variant_matches - primary_matches):,}，跳过阙文 {sum(skipped.values()):,} 条。")
    return [
        row
        for character in sorted(records)
        for row in sorted(records[character], key=lambda row: (row[2].endswith(" · 重文"), row[3]))
    ]


def build_script(records):
    rows = ",\n".join(
        f"    {json.dumps(row, ensure_ascii=False, separators=(',', ':'))}" for row in records
    )
    return f'''// 《說文解字》释文，来源 Shuowen.org（Copyright 2019 Shuowen.org，Apache-2.0）。
// 数据快照 {REPOSITORY}/tree/{REVISION}
// 字脉按 Unicode 字头截取释文开头，去掉内联样式标签并保留上游括注。
// 授权全文见 definitions/LICENSE-APACHE-2.0.txt。此文件由 tools/import-definitions.py 生成。
(() => {{
  const rows = [
{rows}
  ];
  const definitions = Object.create(null);
  for (const [character, text, section, sourceId] of rows) {{
    (definitions[character] ??= []).push({{
      text,
      label: "《说文解字》",
      section,
      url: `{SOURCE_URL}${{sourceId}}`,
    }});
  }}
  window.ZimaiArchiveDefinitions = definitions;
}})();
'''.encode("utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", required=True, type=Path, help=f"Shuowen.org git checkout at {REVISION}")
    parser.add_argument("--check", action="store_true", help="Verify the generated files without writing them")
    args = parser.parse_args()

    source_revision = subprocess.check_output(
        ["git", "-C", str(args.source), "rev-parse", "HEAD"], text=True
    ).strip()
    if source_revision != REVISION:
        parser.error(f"Expected the documented Shuowen.org snapshot at {REVISION}")

    archive = Path(__file__).resolve().parent.parent / "archive"
    definitions = build_records(archive / "index.js", args.source)
    files = {
        archive / "definitions.js": build_script(definitions),
        archive / "definitions" / "LICENSE-APACHE-2.0.txt": (args.source / "LICENSE").read_bytes(),
    }
    for path, content in files.items():
        if args.check:
            if not path.is_file() or path.read_bytes() != content:
                raise SystemExit(f"尚未同步：{path}")
        else:
            path.parent.mkdir(exist_ok=True)
            path.write_bytes(content)
    print(f"已{'核对' if args.check else '生成'} {len(definitions):,} 条释文和授权文件。")


if __name__ == "__main__":
    main()
