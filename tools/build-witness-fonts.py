"""Link archive witnesses to the verified material glyphs in Glyph Atlas.

Requires fonttools[woff] and the local Glyph Atlas metadata and source CSV cache.
From the site directory:
    python tools/build-witness-fonts.py --sources ../../work/glyph-research \
        --meta ../../work/glyph-research/font-representatives-cache
Add --check to compare the generated mapping with the checked-in file.
"""

import argparse
from collections import Counter, defaultdict
import csv
import hashlib
from io import BytesIO, StringIO
import json
from pathlib import Path
import re
from unicodedata import normalize
from urllib.parse import urlsplit

from fontTools.ttLib import TTFont


ROOT = Path(__file__).resolve().parents[1]
PERIODS = ('oracle', 'bronze', 'seal', 'clerical')
ATLAS_VERSION = 'ff9b295ffb81e709e40aa0e851aaa51fa47f7ce9'
# The CSVs come from the same hanzi-glyphs-svg snapshot used to build the archive.
SOURCE_HASHES = {
    'oracle': '622592ba90234f87d07baa57de93e95d68124dc381ec9bcbb2ea0a00ff02382f',
    'bronze': '95ec0c1a56f0b3da58773b5ae548eef4161204e283d32b2eb70a9315e315cdc1',
    'seal': '68e50da8e198e4425979be90135b1485539a70389f4e07d78a4c82973ecaa6d7',
    'clerical': '889a664ac71224c221b7dde1d63ca31d792b928da86fe2dcb464bfd319261415',
}
META_HASHES = {
    'oracle': '52ea6f4eccfff2bcd617d4f174c66732e6d05995962fc9233aef684d673ec28c',
    'bronze': 'f839789d675088aa7d2d79e33af4282e1cf383014c4e8f71c2cdeccc9b2d9d23',
    'seal': '3e5eae3b8140a772b9da61bd9a0d263b305534dd4f8d999e8ba6b7cd0f628dba',
    'clerical': '00138c8d600365396639af74256e7ee2ef301a2b436caf1a584e5926abc30ae6',
}
# Match the source CSV's image host to the witness citation's host and licence.
SOURCE_PROVENANCE = {
    'img.zdic.net': ('www.zdic.net', 'CC0-1.0'),
    'xiaoxue.iis.sinica.edu.tw': ('xiaoxue.iis.sinica.edu.tw', 'CC0-1.0'),
    None: ('github.com', 'CC-BY-4.0'),
}


def checked_bytes(path, expected, *, normalize_newlines=False):
    data = path.read_bytes()
    if normalize_newlines:
        data = data.replace(b'\r\n', b'\n')
    if hashlib.sha256(data).hexdigest() != expected:
        raise ValueError(f'Unexpected checksum for {path}')
    return data


def read_assignment(script, prefix):
    script = script.strip()
    if not script.startswith(prefix) or not script.endswith(';'):
        raise ValueError(f'Unexpected JavaScript assignment for {prefix}')
    return json.loads(script[len(prefix):-1])


def read_witnesses():
    for path in sorted((ROOT / 'archive' / 'shards').glob('c[0-9][0-9][0-9].js')):
        prefix = f'window.ZimaiArchiveShards ??= {{}};\nwindow.ZimaiArchiveShards["{path.stem}"] = '
        yield from read_assignment(path.read_text(encoding='utf-8'), prefix).items()


def substitution_maps(font):
    if 'GSUB' not in font:
        return {}
    gsub = font['GSUB'].table
    (script,) = gsub.ScriptList.ScriptRecord
    if script.ScriptTag != 'DFLT' or script.Script.LangSysRecord:
        raise ValueError('Unexpected GSUB script or language in the bundled font')
    features = gsub.FeatureList.FeatureRecord
    lookups = gsub.LookupList.Lookup
    maps = {}
    for index in script.Script.DefaultLangSys.FeatureIndex:
        feature = features[index]
        tag = re.fullmatch(r'ss0([1-9])', feature.FeatureTag)
        (lookup_index,) = feature.Feature.LookupListIndex
        lookup = lookups[lookup_index]
        if not tag or lookup.LookupType != 1 or lookup.LookupFlag:
            raise ValueError(f'Unexpected GSUB feature {feature.FeatureTag}')
        maps[int(tag[1])] = {base: alt for sub in lookup.SubTable for base, alt in sub.mapping.items()}
    return maps


def read_font_slots():
    typography = ROOT / 'archive' / 'typography'
    manifest = checked_bytes(typography / 'SHA256SUMS.txt',
                             'fd4bc3d07be2384df79cf3241ed40800587bd012a7fdd2582d2a384464d00996',
                             normalize_newlines=True)
    coverage = {layer: {} for layer in PERIODS}
    for line in manifest.decode('ascii').splitlines():
        digest, filename = line.split()
        layer, _ = filename.rsplit('-', 1)
        with TTFont(BytesIO(checked_bytes(typography / filename, digest))) as font:
            features = substitution_maps(font)
            outlines = font['glyf']
            for codepoint, base in font.getBestCmap().items():
                char = chr(codepoint)
                if char in coverage[layer]:
                    raise ValueError(f'Overlapping cmap coverage for {char} in {layer}')
                glyphs = {0: base}
                for slot, mapping in features.items():
                    if base in mapping:
                        glyphs[slot] = mapping[base]
                if len(glyphs) != len(set(glyphs.values())):
                    raise ValueError(f'Repeated glyph substitution for {char} in {filename}')
                usable = set()
                for slot, name in glyphs.items():
                    glyph = outlines[name]
                    if glyph.numberOfContours > 0 and glyph.xMin < glyph.xMax and glyph.yMin < glyph.yMax:
                        usable.add(slot)
                coverage[layer][char] = set(glyphs), usable
    return coverage


def citation(era, title):
    return tuple(' '.join(normalize('NFC', field).split()) for field in (era, title))


def read_materials(sources, layer):
    data = checked_bytes(sources / f'{layer}.csv', SOURCE_HASHES[layer])
    materials = defaultdict(lambda: defaultdict(list))
    # Include all rows, even those outside the font's slot limit or archive index.
    for row in csv.DictReader(StringIO(data.decode('utf-8-sig'), newline='')):
        key = citation(row['period'], row['source_book'] or row['variant'])
        materials[row['modern_char']][key].append(row)
    return materials


def match_layer(layer, period, materials, metadata, font_slots, witnesses, result):
    if font_slots.keys() != metadata.keys():
        raise ValueError(f'Font and metadata have different character coverage in {layer}')
    counts = Counter()
    for char, variants in metadata.items():
        available, usable = font_slots[char]
        if available != set(range(len(variants))):
            raise ValueError(f'GSUB slots and metadata differ for {char} in {layer}')
        keys = [citation(*variant) for variant in variants]
        keys_count = Counter(keys)
        for slot, key in enumerate(keys):
            if slot not in usable:
                counts['no usable outline'] += 1
                continue
            _, title = key
            if not title or (layer == 'oracle' and not re.search(r'[0-9]', title)):
                counts['unspecified material'] += 1
                continue
            candidates = materials[char].get(key, ())
            if len(candidates) != 1 or keys_count[key] != 1:
                counts['unresolved citation'] += 1
                continue
            (row,) = candidates
            witness_id = f"{layer}-{row['source_id']}"
            record = witnesses.get(char, {}).get(witness_id)
            if record is None:
                counts['outside archive'] += 1
                continue
            _, record_period, book, number, era, source_id, url, image, rights = record
            origins = SOURCE_PROVENANCE.get(urlsplit(row['source_url']).hostname)
            if (record_period, book, number, era, source_id) != (
                period, row['source_book'], row['source_number'], row['period'], row['source_id']
            ) or origins != (urlsplit(url).hostname, rights):
                raise ValueError(f'Source and witness disagree for {char} {witness_id}')
            if witness_id in result[char]:
                raise ValueError(f'Several slots correspond to {char} {witness_id}')
            result[char][witness_id] = slot
            counts['verified'] += 1
            counts['already has a local image'] += bool(image)
    return counts


def main():
    argparser = argparse.ArgumentParser(description=__doc__)
    argparser.add_argument('--sources', required=True, type=Path, help='hanzi-glyphs-svg CSV snapshot directory')
    argparser.add_argument('--meta', required=True, type=Path, help='Pinned Glyph Atlas metadata cache directory')
    argparser.add_argument('--check', action='store_true', help='Verify the generated output without writing it')
    args = argparser.parse_args()

    witnesses = {char: {row[0]: row for row in rows} for char, rows in read_witnesses()}
    coverage = read_font_slots()
    result = defaultdict(dict)
    for period, layer in enumerate(PERIODS):
        data = checked_bytes(args.meta / f'data_meta_{layer}.js', META_HASHES[layer]).decode('utf-8')
        prefix = f'window.GA_META=window.GA_META||{{}};\nwindow.GA_META["{layer}"]='
        metadata = read_assignment(data.replace('\r\n', '\n'), prefix)
        counts = match_layer(layer, period, read_materials(args.sources, layer), metadata,
                             coverage[layer], witnesses, result)
        print(f'{layer}: {dict(counts)}')

    lines = [f'/* Glyph Atlas {ATLAS_VERSION}. Verified witness ID to OpenType stylistic slot. */',
             'window.ZimaiWitnessFonts={']
    for char, matches in sorted(result.items()):
        key = json.dumps(char, ensure_ascii=False)
        data = json.dumps(matches, ensure_ascii=False, sort_keys=True, separators=(',', ':'))
        lines.append(f'{key}:{data},')
    lines.extend(('};', ''))
    output = '\n'.join(lines)
    path = ROOT / 'archive' / 'witness-fonts.js'
    if args.check:
        if not path.is_file() or path.read_text(encoding='utf-8') != output:
            raise SystemExit(f'Generated witness slots differ from {path}')
    else:
        path.write_text(output, encoding='utf-8', newline='\n')
    print(f'{sum(map(len, result.values())):,} witness slots across {len(result):,} characters')


if __name__ == '__main__':
    main()
