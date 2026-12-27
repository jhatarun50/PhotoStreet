#!/usr/bin/env python3
"""Subset the self-hosted Fontsource fonts to the glyphs the built site
actually uses. Source files come from the @fontsource packages in
node_modules; outputs land in src/assets/fonts/ and are referenced by
src/styles/fonts.css. Re-run after adding new copy or glyphs:
    npm run build && python3 scripts/subset-fonts.py
"""
import re
import string
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / 'dist'
OUT = ROOT / 'src' / 'assets' / 'fonts'
OUT.mkdir(parents=True, exist_ok=True)

def html_text():
    texts = []
    for p in DIST.rglob('*.html'):
        t = p.read_text(encoding='utf-8', errors='ignore')
        t = re.sub(r'<script.*?</script>', ' ', t, flags=re.S)
        t = re.sub(r'<style.*?</style>', ' ', t, flags=re.S)
        texts.append(re.sub(r'<[^>]+>', ' ', t))
    return '\n'.join(texts)

def em_text():
    out = []
    for p in DIST.rglob('*.html'):
        t = p.read_text(encoding='utf-8', errors='ignore')
        out += re.findall(r'<em[^>]*>(.*?)</em>', t, flags=re.S)
    return ' '.join(re.sub(r'<[^>]+>', ' ', e) for e in out)

def css_string_chars():
    chars = ''
    for p in (ROOT / 'src' / 'styles').glob('*.css'):
        chars += '\n'.join(re.findall(r'content:\s*"([^"]*)"', p.read_text(encoding='utf-8')))
    return chars

all_text = html_text()
inter_chars = set(all_text) | set(css_string_chars())
# Always keep printable ASCII + Latin-1 supplement (names, user text, etc.)
inter_chars |= {chr(c) for c in range(0x20, 0x100)}
inter_chars |= set('→↗↓✕☰★×·—–‘’“”©®°•✓✉☎◷')

# Accent words change with the copy, so always keep every Latin letter and
# digit: a missing glyph silently falls back to another font mid-word.
serif_chars = set(em_text()) | set(string.ascii_letters + string.digits + ".,'’-&!? ")

mono_chars = {chr(c) for c in range(0x20, 0x7F)} | set('—·×↗→')

def unicodes(chars):
    return ','.join(f'U+{ord(c):04X}' for c in sorted(chars))

def subset(src_rel, out_name, chars, fmt):
    src = ROOT / 'node_modules' / src_rel
    out = OUT / out_name
    cmd = [
        sys.executable, '-m', 'fontTools.subset', str(src),
        f'--output-file={out}', '--flavor=woff2',
        f'--unicodes={unicodes(chars)}',
        '--layout-features=kern,liga,mark,mkmk',
        '--desubroutinize',
    ]
    subprocess.run(cmd, check=True)
    print(f'{out_name}: {len(chars)} glyphs, {src.stat().st_size} -> {out.stat().st_size} bytes')

subset('@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2',
       'inter-tight-subset.woff2', inter_chars, 'woff2-variations')
subset('@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2',
       'instrument-serif-italic-subset.woff2', serif_chars, 'woff2')
subset('@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2',
       'jetbrains-mono-subset.woff2', mono_chars, 'woff2-variations')

# Homepage headline: Newsreader pinned to weight 500 at display size (static).
with tempfile.TemporaryDirectory() as tmp:
    for style, out_name in (('normal', 'newsreader-display-subset.woff2'),
                            ('italic', 'newsreader-display-italic-subset.woff2')):
        static = Path(tmp) / f'{style}.ttf'
        subprocess.run([
            sys.executable, '-m', 'fontTools.varLib.instancer',
            str(ROOT / 'node_modules/@fontsource-variable/newsreader/files'
                / f'newsreader-latin-opsz-{style}.woff2'),
            'wght=500', 'opsz=72', '-o', str(static),
        ], check=True)
        # An absolute source path overrides the node_modules prefix in subset().
        subset(static, out_name, serif_chars, 'woff2')
