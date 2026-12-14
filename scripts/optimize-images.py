"""Generate static image variants: python3 scripts/optimize-images.py (Pillow required).

Originals are preserved. WebP uses lossless compression; a variant is only
published when it is smaller than the original. Full-size JPEG/WebP files stay
untouched unless lossless WebP is smaller. Never upscale a source image.
"""

import json
import re
from io import BytesIO
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
OUTPUT = PUBLIC / "images/optimized"
OUTPUT.mkdir(parents=True, exist_ok=True)
manifest = {}

for source in dict.fromkeys(re.findall(r'src: "(/images/[^"]+)"', (ROOT / "src/lib/site.ts").read_text())):
    original = PUBLIC / source.lstrip("/")
    with Image.open(original) as image:
        image = ImageOps.exif_transpose(image).convert("RGBA")
        if image.getextrema()[3] == (255, 255):
            image = image.convert("RGB")
        width, height = image.size
        original_size = original.stat().st_size
        stem = re.sub(r"[^a-z0-9]+", "-", original.stem.lower()).strip("-")
        variants = []
        full_source = source
        full_size = original_size

        # Already compressed photographs are kept byte-for-byte at full size.
        if original.suffix.lower() == ".png":
            buffer = BytesIO()
            image.save(buffer, "WEBP", lossless=True, method=6)
            if buffer.tell() < original_size:
                name = f"{stem}-{width}.webp"
                (OUTPUT / name).write_bytes(buffer.getvalue())
                full_source = f"/images/optimized/{name}"
                full_size = buffer.tell()

        for target_width in (320, 480, 640, 960):
            if target_width >= width:
                continue
            resized = image.resize((target_width, round(height * target_width / width)), Image.Resampling.LANCZOS)
            buffer = BytesIO()
            resized.save(buffer, "WEBP", lossless=True, method=4)
            if buffer.tell() >= full_size:
                continue
            name = f"{stem}-{target_width}.webp"
            (OUTPUT / name).write_bytes(buffer.getvalue())
            variants.append(f"/images/optimized/{name} {target_width}w")

        variants.append(f"{full_source.replace(' ', '%20')} {width}w")
        manifest[source] = {"src": full_source, "w": width, "h": height, "srcSet": ", ".join(variants)}
        print(f"{original.name}: {original_size:,} → {full_size:,} bytes; {len(variants) - 1} responsive variants", flush=True)

(ROOT / "src/lib/image-variants.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n")
