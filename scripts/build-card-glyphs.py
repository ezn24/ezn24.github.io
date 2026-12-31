"""Rebuild assets/card-glyphs.json, the outlines used by render-localization-cards.py.
Only needed when card wording changes. Needs fonttools, Inter and Noto Sans CJK."""
import json
from pathlib import Path
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

INTER = '/usr/share/fonts/opentype/inter/'
CJK = '/usr/share/fonts/opentype/noto/NotoSansCJK-'
WORDS = '個專案字串參與項目占比現存・元件語言合計歷年繁中翻譯貢獻每日自動更新完整明細另有還…·—–’↗&é'
OUT = Path(__file__).resolve().parents[1] / 'assets' / 'card-glyphs.json'

def outlines(latin, cjk):
    fonts, result = (TTFont(INTER + latin), TTFont(CJK + cjk, fontNumber=4)), {}
    for char in sorted(set(map(chr, range(32, 127))) | set(WORDS)):
        for font in fonts:
            name = font.getBestCmap().get(ord(char))
            if name:
                glyphs, scale = font.getGlyphSet(), 1000 / font['head'].unitsPerEm
                pen = SVGPathPen(glyphs, ntos=lambda v: str(round(v)))
                glyphs[name].draw(TransformPen(pen, (scale, 0, 0, -scale, 0, 0)))
                result[char] = [round(font['hmtx'][name][0] * scale), pen.getCommands()]
                break
    return result

OUT.write_text(json.dumps({'medium': outlines('Inter-Medium.otf', 'Medium.ttc'),
                           'semibold': outlines('Inter-SemiBold.otf', 'Bold.ttc')}, ensure_ascii=False, separators=(',', ':')))
