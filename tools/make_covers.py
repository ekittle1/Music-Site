"""Make web-sized copies of album art: python3 tools/make_covers.py  (needs: pip install pillow)"""
from pathlib import Path
from PIL import Image

covers = Path(__file__).resolve().parent.parent / "assets" / "covers"
for p in sorted(covers.iterdir()):
    if p.suffix.lower() not in (".jpg", ".jpeg", ".png") or p.stem.endswith("-500"):
        continue
    im = Image.open(p).convert("RGB")
    im.thumbnail((1000, 1000))
    jpg = p.with_suffix(".jpg")
    im.save(jpg, "JPEG", quality=78, optimize=True, progressive=True)
    im.save(p.with_suffix(".webp"), "WEBP", quality=78)
    small = im.copy(); small.thumbnail((500, 500))
    small.save(p.with_name(p.stem + "-500.webp"), "WEBP", quality=78)
    if p.suffix.lower() == ".png":
        p.unlink()
    print("ok", jpg.name)
