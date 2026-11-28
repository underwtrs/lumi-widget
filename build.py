"""Собирает виджет из src/ в один файл lumi.js (его и подключают на сайты).

Запуск:  python build.py
Порядок частей важен: настройки -> звук -> языки -> ядро -> внешний API.
"""
import json
from pathlib import Path

VERSION = '1.0.0'
ROOT = Path(__file__).resolve().parent
SRC = ROOT / 'src'
PARTS = ['config.js', 'audio.js', 'lang.js', 'core.js', 'api.js']


def read(name):
    return (SRC / name).read_text(encoding='utf-8').replace('\r\n', '\n')


def main():
    css = read('style.css')
    out = [
        f'/*! Lumi {VERSION} — пиксельный маскот для любого сайта · https://github.com/underwtrs/lumi-widget */',
        '/* Файл собран из src/ командой `python build.py` — правьте исходники, а не его. */',
        '(function () {',
        'if (window.Lumi && window.Lumi.version) return;   // подключили дважды — второй раз ничего не делаем',
        f'const LUMI = {{ version: {json.dumps(VERSION)} }};',
        f'LUMI.css = {json.dumps(css, ensure_ascii=False)};',
    ]
    for name in PARTS:
        out.append(f'\n// ===== src/{name} =====')
        out.append(read(name).rstrip())
    out.append('})();\n')
    target = ROOT / 'lumi.js'
    target.write_text('\n'.join(out), encoding='utf-8', newline='\n')
    print(f'lumi.js: {target.stat().st_size // 1024} KB')


if __name__ == '__main__':
    main()
