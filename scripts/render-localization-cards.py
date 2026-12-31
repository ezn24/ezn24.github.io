"""Generate small README images from the existing authenticated snapshot (no API calls)."""
import json
from collections import OrderedDict
from pathlib import Path
from urllib.parse import urlsplit
from xml.sax.saxutils import escape
import xml.etree.ElementTree as ET

ET.register_namespace('', 'http://www.w3.org/2000/svg')

ROOT = Path(__file__).resolve().parents[1]
# Inter and Noto Sans outlines, so the card matches the profile without needing fonts in Actions
GLYPHS = json.loads((ROOT / 'assets' / 'card-glyphs.json').read_text(encoding='utf-8'))

def projects(snapshot, platform):
    if platform == 'crowdin':
        return [dict(name=row['name'].replace(' — ', ' / '), count=row['personalCount'],
                     total=row['personalTotal']) for row in snapshot[platform]
                if row.get('personalStatus') == 'available']
    grouped = OrderedDict()
    seen = set()
    for row in snapshot['weblate']:
        if row.get('personalStatus') != 'available':
            continue
        if row['api'] in seen:
            raise ValueError('Duplicate Weblate translation endpoint')
        seen.add(row['api'])
        slug = urlsplit(row['api']).path.split('/')[3]
        project = grouped.setdefault(slug, dict(name=row['name'].split(' — ')[0], count=0, total=0))
        project['count'] += row['personalCount']
        project['total'] += row['personalTotal']
    return list(grouped.values())

def logo(platform, dark, x, y, width, height):
    """Embed the official vector artwork; no external image fetches in README."""
    name = platform + ('-white.svg' if dark else '-dark.svg')
    root = ET.parse(ROOT / 'assets' / 'platform-logos' / name).getroot()
    allowed = {'svg', 'g', 'path', 'defs', 'linearGradient', 'radialGradient',
               'stop', 'clipPath', 'rect', 'circle', 'polygon', 'polyline', 'line', 'use'}
    for parent in list(root.iter()):
        for child in list(parent):
            if child.tag.rsplit('}', 1)[-1] not in allowed:
                parent.remove(child)
    viewbox = [float(value) for value in root.get('viewBox').split()]
    scale = min(width / viewbox[2], height / viewbox[3])
    tx = x - viewbox[0] * scale
    ty = y + (height - viewbox[3] * scale) / 2 - viewbox[1] * scale
    group = ET.Element('{http://www.w3.org/2000/svg}g', {
        'transform': f'translate({tx},{ty}) scale({scale})',
        'fill': root.get('fill', 'black')})
    definitions = ET.SubElement(group, '{http://www.w3.org/2000/svg}defs')
    for child in root:
        if child.tag.rsplit('}', 1)[-1] in {'linearGradient', 'radialGradient', 'clipPath'}:
            definitions.append(child)
        else:
            group.append(child)
    return ET.tostring(group, encoding='unicode')


def draw(x, y, value, size, color, weight='medium', anchor='start'):
    """Text as outlines; a value with an unknown character falls back to live text."""
    value, glyphs = str(value), GLYPHS[weight]
    if any(char not in glyphs for char in value):
        return (f'<text x="{x}" y="{y}" fill="{color}" font-size="{size}" font-weight="{600 if weight == "semibold" else 500}" '
                f'text-anchor="{anchor}" font-family="Inter,Noto Sans TC,sans-serif">{escape(value)}</text>')
    if anchor == 'end':
        x -= sum(glyphs[char][0] for char in value) * size / 1000
    parts, offset = [], 0
    for char in value:
        advance, path = glyphs[char]
        if path:
            parts.append(f'<path transform="translate({offset})" d="{path}"/>')
        offset += advance
    return f'<g transform="translate({x:.1f} {y:.1f}) scale({size/1000})" fill="{color}">{"".join(parts)}</g>'


def render(snapshot, theme, phone=False):
    dark = theme == 'dark'
    fg, muted, line, stripe = ('#f2f1ee', '#a7a6a8', '#343841', '#15181f') if dark else ('#101014', '#5f6068', '#d0d3da', '#f5f6f9')
    accents = {'weblate': '#2eccaa' if dark else '#15806a', 'crowdin': '#7596ff' if dark else '#4168de'}
    data = {platform: projects(snapshot, platform) for platform in ('weblate', 'crowdin')}
    width, card, pad, step = (400, 400, 16, 29) if phone else (900, 440, 22, 29)
    parts, top = [], 0
    for column, (platform, rows) in enumerate(data.items()):
        count = len(rows) if phone else max(map(len, data.values()))
        x, height = 0 if phone else column * 460, 108 + step * count + 76
        left, strings, right = x + pad, x + card - pad - 92, x + card - pad
        parts.append(f'<rect x="{x+.5}" y="{top+.5}" width="{card-1}" height="{height-1}" rx="12" fill="none" stroke="{line}"/>')
        parts.append(logo(platform, dark, left, top + 20, 140, 34))
        parts.append(draw(right, top + 43, f'{len(rows)} 個專案 Projects', 15, fg, 'semibold', 'end'))
        for position, value, anchor in ((left, '參與項目 Projects', 'start'), (strings, '字串 Strings', 'end'), (right, '占比 Share', 'end')):
            parts.append(draw(position, top + 88, value, 13, muted, anchor=anchor))
        for index, row in enumerate(rows):
            if not 0 <= row['count'] <= row['total'] or row['total'] <= 0:
                raise ValueError('Invalid project counts')
            y = top + 102 + step * index
            share = 100 * row['count'] / row['total']
            label = '<0.1%' if 0 < share < .1 else f'{share:.1f}%'
            if index % 2 == 0:
                parts.append(f'<rect x="{x+10}" y="{y}" width="{card-20}" height="{step}" rx="6" fill="{stripe}"/>')
            parts.append(draw(left, y + 20, row['name'], 15, fg))
            parts.append(draw(strings, y + 20, f"{row['count']:,}", 15, muted, anchor='end'))
            parts.append(draw(right, y + 20, label, 15, accents[platform], 'semibold', 'end'))
        zh, en = (('現存字串・元件與語言合計', 'Current strings · all components & languages') if platform == 'weblate'
                  else ('歷年繁中翻譯貢獻占比', 'All-time Traditional Chinese translation share'))
        bottom = top + height
        parts.append(f'<path d="M{left} {bottom-64}H{right}" stroke="{line}"/>')
        parts.append(draw(left, bottom - 38, zh, 13, muted))
        parts.append(draw(left, bottom - 19, en, 13, muted))
        if phone:
            top = bottom + 16
    y = (top - 16 if phone else bottom) + 28
    parts.append(draw(0, y, '每日自動更新 Updated daily', 13, muted))
    parts.append(draw(width, y, '完整明細 Full details ↗', 13, muted, anchor='end'))
    return '\n'.join([
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{y+8}" viewBox="0 0 {width} {y+8}" role="img" aria-labelledby="title desc">',
        '<title id="title">在地化貢獻 (Localization contributions) — ezn24</title>',
        '<desc id="desc">Weblate: current contributed strings across all components and languages. Crowdin: all-time Traditional Chinese translation share. Proofreading excluded. Full bilingual list of participating projects.</desc>',
        *parts, '</svg>']) + '\n'

def main():
    snapshot = json.loads((ROOT / 'localization-progress.json').read_text(encoding='utf-8'))
    destination = ROOT / 'assets'
    destination.mkdir(exist_ok=True)
    for theme in ('dark', 'light'):
        (destination / f'localization-{theme}.svg').write_text(render(snapshot, theme), encoding='utf-8')
        (destination / f'localization-phone-{theme}.svg').write_text(render(snapshot, theme, True), encoding='utf-8')
    print('Generated compact localization cards from the shared snapshot')

if __name__ == '__main__':
    main()
