"""Makes vazirmatn-resume-{400,600,700}.woff2, the font of the Persian résumé, from Vazirmatn 33.003.

    pip install fonttools brotli
    npm pack vazirmatn@33.0.3 && tar xf vazirmatn-33.0.3.tgz
    python resume/fonts/vazirmatn-resume.py package/fonts/ttf resume/fonts

It looks like the original, but every letter has a glyph of its own, so that PDF readers
(and résumé parsers, which use them) get whole Persian words in the right order:
- the character map has no presentation forms: Chromium would write those instead of normal letters;
- lam-alef is two glyphs: from one glyph for two letters, many readers print alef-lam;
- the half-space and the right-to-left mark have glyphs: around a hidden character Chromium cuts the word up;
- the feature "ss20" draws the digits 0-9 as Persian digits, because some readers turn Persian digits around.
"""

import sys
from copy import deepcopy
from io import BytesIO

from fontTools.otlLib.builder import ChainContextSubstBuilder, ChainContextualRule, SingleSubstBuilder
from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables import otTables
from fontTools.ttLib.tables._g_l_y_f import Glyph, GlyphCoordinates
from fontTools.ttLib.tables.ttProgram import Program

LATIN = [*range(0x20, 0x7F), 0xAB, 0xB7, 0xBB, 0xD7, 0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2022, 0x2026]
PERSIAN = [*range(0x600, 0x700), 0x200C, 0x200D, 0x200F]


def outline(points):
    """A one-contour glyph from (x, y, on-curve) points."""
    glyph = Glyph()
    glyph.numberOfContours = 1
    glyph.coordinates = GlyphCoordinates([(x, y) for x, y, _ in points])
    glyph.flags = bytearray(on for *_, on in points)
    glyph.endPtsOfContours = [len(points) - 1]
    glyph.program = Program()
    glyph.program.fromBytecode(b"")
    return glyph


def split_lam_alef(glyph):
    """The leaning alef stroke, and the rest. They overlap a little, so no seam shows."""
    points = [(x, y, on & 1) for (x, y), on in zip(glyph.coordinates, glyph.flags)]
    n = len(points)
    top = next(i for i in range(n) if points[i][2] and points[i][1] > 1200 and points[i][0] < 200)
    left = next(i for i in range(top - 1, top - n, -1) if points[i][2])
    right = next(i for i in range(top + 2, top + n) if points[i % n][2])
    alef = [points[i % n] for i in range(left, right + 1)]
    (x1, y1, _), (x2, y2, _) = alef[0], alef[-1]
    alef += [(x2 - 30, y2 // 2, 1), (x1 + 30, y1 // 2, 1)]
    return alef, [points[i % n] for i in range(right, left + n + 1)]


def build(source, target):
    font = TTFont(source)
    glyf, metrics, gsub = font["glyf"], font["hmtx"].metrics, font["GSUB"].table
    lookups, cmap, added = gsub.LookupList.Lookup, font.getBestCmap(), []

    def add_glyph(name, glyph, advance):
        font.setGlyphOrder([*font.getGlyphOrder(), name])
        glyf[name] = glyph
        glyph.recalcBounds(glyf)
        metrics[name] = (advance, getattr(glyph, "xMin", 0))
        added.append(name)
        return name

    def add_lookup(builder):
        builder.lookup_index = len(lookups)
        lookups.append(builder.build())
        return builder

    def swap(pairs):
        builder = SingleSubstBuilder(font, None)
        builder.mapping = pairs
        return add_lookup(builder)

    def add_to(tag, builder):
        for record in gsub.FeatureList.FeatureRecord:
            if record.FeatureTag == tag:
                record.Feature.LookupListIndex.append(builder.lookup_index)

    # Lam-alef, with or without a letter before it
    alef, context = "uniFE8E", ChainContextSubstBuilder(font, None)
    for lam, shape in (("uniFEDF", "uniFEFB"), ("uniFEE0", "uniFEFC")):
        for lookup in lookups:
            for table in lookup.SubTable:
                found = getattr(table, "ligatures", {}).get(lam, [])
                found[:] = [item for item in found if item.Component != [alef]]
        stroke, rest = split_lam_alef(glyf[shape])
        room = stroke[-1][0]
        rest = outline([(x - room, y, on) for x, y, on in rest])
        first = swap({lam: add_glyph(f"{lam}.beforeAlef", rest, metrics[shape][0] - room)})
        second = swap({alef: add_glyph(f"{alef}.after.{lam}", outline(stroke), room)})
        context.rules.append(ChainContextualRule([], [[lam], [alef]], [], [[first], [second]]))
    add_to("rlig", add_lookup(context))

    # Half-space (ZWNJ) and right-to-left mark (RLM): shaping hides them, unless a rule has replaced them
    hidden = {cmap[code]: add_glyph(name, Glyph(), 0) for code, name in ((0x200C, "halfspace"), (0x200F, "rtlmark"))}
    add_to("ccmp", swap(hidden))

    # 0-9 drawn as Persian digits, on request
    digits = {}
    for i in range(10):
        persian = cmap[0x6F0 + i]
        digits[cmap[0x30 + i]] = add_glyph(f"digit{i}.fa", deepcopy(glyf[persian]), metrics[persian][0])
    record = otTables.FeatureRecord()
    record.FeatureTag, record.Feature = "ss20", otTables.Feature()
    record.Feature.FeatureParams, record.Feature.LookupListIndex = None, []
    gsub.FeatureList.FeatureRecord.append(record)
    for script in gsub.ScriptList.ScriptRecord:
        for language in [script.Script.DefaultLangSys, *(r.LangSys for r in script.Script.LangSysRecord)]:
            language.FeatureIndex.append(len(gsub.FeatureList.FeatureRecord) - 1)
    add_to("ss20", swap(digits))

    # Written and read back, so that the tables' own counters are right for the subsetter
    font.save(buffer := BytesIO())
    font = TTFont(buffer)
    options = Options(layout_features=[*Options().layout_features, "ss20"], flavor="woff2")
    subsetter = Subsetter(options)
    subsetter.populate(unicodes=LATIN + PERSIAN)
    subsetter.subset(font)
    assert set(added) <= set(font.getGlyphOrder()), "the subsetter dropped a new glyph"
    assert not any(0xFB50 <= code <= 0xFEFF for code in font.getBestCmap()), "presentation forms are back"
    font.flavor = "woff2"
    font.save(target)


for style, weight in (("Regular", 400), ("SemiBold", 600), ("Bold", 700)):
    build(f"{sys.argv[1]}/Vazirmatn-{style}.ttf", f"{sys.argv[2]}/vazirmatn-resume-{weight}.woff2")
