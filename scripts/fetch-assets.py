"""
Fetch self-hosted woff2 fonts into src/fonts/ and official brand SVGs + LICENSE
files into public/logos/.
"""

from __future__ import annotations

import re
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FONTS_DIR = ROOT / "src" / "fonts"
LOGOS_DIR = ROOT / "public" / "logos"

UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"
)


def fetch_bytes(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read()


def download_fonts() -> None:
    FONTS_DIR.mkdir(parents=True, exist_ok=True)
    specs = [
        (
            "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@100..900&display=swap",
            "InterTight-Variable.woff2",
            None,
        ),
        (
            "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap",
            "InstrumentSerif-Regular.woff2",
            r"font-style:\s*normal;[^}]*?url\((https://[^)]+\.woff2)\)",
        ),
        (
            "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap",
            "InstrumentSerif-Italic.woff2",
            r"font-style:\s*italic;[^}]*?url\((https://[^)]+\.woff2)\)",
        ),
        (
            "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@100..800&display=swap",
            "JetBrainsMono-Variable.woff2",
            None,
        ),
    ]

    for css_url, filename, pattern in specs:
        css = fetch_bytes(css_url).decode("utf-8")
        if pattern:
            m = re.search(pattern, css, re.DOTALL)
        else:
            # Prefer the latin subset (last @font-face block in Google Fonts CSS)
            blocks = re.findall(r"url\((https://[^)]+\.woff2)\)", css)
            m = blocks[-1] if blocks else None
        font_url = m.group(1) if hasattr(m, "group") else m
        if not font_url:
            raise RuntimeError(f"Could not find woff2 URL for {filename} in:\n{css}")
        out = FONTS_DIR / filename
        out.write_bytes(fetch_bytes(font_url))
        print(f"Downloaded font {out.name} ({out.stat().st_size:,} bytes)")


def download_logos() -> None:
    LOGOS_DIR.mkdir(parents=True, exist_ok=True)

    devicon_base = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons"
    devicons = {
        "python.svg": f"{devicon_base}/python/python-original.svg",
        "javascript.svg": f"{devicon_base}/javascript/javascript-original.svg",
        "html.svg": f"{devicon_base}/html5/html5-original.svg",
        "css.svg": f"{devicon_base}/css3/css3-original.svg",
        "bootstrap.svg": f"{devicon_base}/bootstrap/bootstrap-original.svg",
        "react.svg": f"{devicon_base}/react/react-original.svg",
        "flask.svg": f"{devicon_base}/flask/flask-original.svg",
        "django.svg": f"{devicon_base}/django/django-plain.svg",
        "mongodb.svg": f"{devicon_base}/mongodb/mongodb-original.svg",
        "github.svg": f"{devicon_base}/github/github-original.svg",
        "netlify.svg": f"{devicon_base}/netlify/netlify-original.svg",
    }

    for name, url in devicons.items():
        data = fetch_bytes(url)
        (LOGOS_DIR / name).write_bytes(data)
        print(f"Downloaded devicon {name}")

    # Devicon LICENSE
    devicon_lic = fetch_bytes(
        "https://raw.githubusercontent.com/devicons/devicon/master/LICENSE"
    )
    (LOGOS_DIR / "LICENSE-devicon.txt").write_bytes(devicon_lic)

    # Simple Icons coloured SVGs (Render & Google Gemini)
    simple_icons = {
        "render.svg": ("https://cdn.simpleicons.org/render/46E3B7", "#46E3B7"),
        "gemini.svg": ("https://cdn.simpleicons.org/googlegemini/8E75B2", "#8E75B2"),
    }
    for name, (url, _color) in simple_icons.items():
        data = fetch_bytes(url)
        (LOGOS_DIR / name).write_bytes(data)
        print(f"Downloaded simple-icon {name}")

    si_lic = fetch_bytes(
        "https://raw.githubusercontent.com/simple-icons/simple-icons/develop/LICENSE.md"
    )
    (LOGOS_DIR / "LICENSE-simple-icons.md").write_bytes(si_lic)


if __name__ == "__main__":
    download_fonts()
    download_logos()
