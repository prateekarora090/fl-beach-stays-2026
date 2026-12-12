#!/usr/bin/env python3
"""
Builds a single self-contained shareable HTML file:
  /home/antigravity/fl-beach-stays/shareable/fl-beach-stays-2026-complete.html
with ALL 443 unique WebP thumbnails embedded as base64 data URIs + full site_data.json
+ CSS + JS + MapLibre fallback so it opens directly in any browser with zero server
and zero broken images.
"""
import base64, io, json
from pathlib import Path
from PIL import Image

ROOT = Path("/home/antigravity/fl-beach-stays")
PUBLIC = ROOT / "public"
SHARE = ROOT / "shareable"
SHARE.mkdir(parents=True, exist_ok=True)

def main():
    data = json.loads((PUBLIC / "data" / "site_data.json").read_text())
    thumbs = sorted({ph["thumb"] for o in data["options"] for ph in (o.get("photos") or []) if ph.get("thumb")})

    b64_map = {}
    total_raw = 0
    for rel in thumbs:
        p = PUBLIC / rel
        im = Image.open(p).convert("RGB")
        im.thumbnail((360, 270), Image.Resampling.LANCZOS)
        buf = io.BytesIO()
        im.save(buf, format="WEBP", quality=64, method=4)
        raw = buf.getvalue()
        total_raw += len(raw)
        b64_map[rel] = "data:image/webp;base64," + base64.b64encode(raw).decode("ascii")

    css = (PUBLIC / "styles.css").read_text()
    ml_css = (PUBLIC / "vendor" / "maplibre-gl.css").read_text()
    ml_js = (PUBLIC / "vendor" / "maplibre-gl.js").read_text()
    app_js = (PUBLIC / "app.js").read_text()
    editorial_js = (PUBLIC / "editorial.js").read_text()
    html = (PUBLIC / "index.html").read_text()

    # Inline CSS and MapLibre CSS
    html = html.replace('<link rel="stylesheet" href="./vendor/maplibre-gl.css" />', f'<style>{ml_css}</style>')
    html = html.replace('<link rel="stylesheet" href="./styles.css" />', f'<style>{css}</style>')

    # Inject embedded data + embedded WebP thumbnails + inline scripts
    payload_script = (
        f"<script>window.__EMBEDDED_DATA__ = {json.dumps(data, ensure_ascii=False)};</script>\n"
        f"<script>window.__EMBEDDED_THUMBS__ = {json.dumps(b64_map, ensure_ascii=False)};</script>\n"
        f"<script>{ml_js}</script>\n"
        f"<script>{app_js}</script>\n"
        f"<script>{editorial_js}</script>"
    )
    html = html.replace('<script src="./vendor/maplibre-gl.js"></script>\n  <script src="./app.js"></script>\n  <script src="./editorial.js"></script>', payload_script)

    out_path = SHARE / "fl-beach-stays-2026-complete.html"
    out_path.write_text(html, encoding="utf-8")
    print(f"Built {out_path}: {len(b64_map)} embedded WebP photos ({total_raw/1e6:.2f} MB raw) -> {out_path.stat().st_size/1e6:.2f} MB single shareable HTML")

if __name__ == "__main__":
    main()
