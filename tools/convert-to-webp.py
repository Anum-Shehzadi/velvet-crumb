"""
Velvet Crumb - image converter (JPG / PNG  ->  small WebP)

One-time setup (in the terminal):   pip install pillow

1) Normal photos (products, etc.): converts every image inside a folder, or one single file.
   The result is saved next to the original, with the same name in lowercase and the .webp ending.
       python tools/convert-to-webp.py "assets/images/products img/cookies"
       python tools/convert-to-webp.py "assets/images/products img/cookies/choc chip.jpg"

2) Banner photos: creates 3 sizes (name-640.webp, name-1024.webp, name-1600.webp) so the browser can
   pick the right one with srcset. Give the output folder and a short name:
       python tools/convert-to-webp.py "C:/Downloads/new banner.jpg" --banner assets/images/banners/gifting

After converting, delete the original JPG/PNG (they are huge) and use the .webp path in data/products.json.
"""
import argparse
import sys
from pathlib import Path

from PIL import Image, ImageOps

PHOTO_MAX_SIDE = 1000      # product photos are shown small, 1000px is plenty
PHOTO_QUALITY = 78
BANNER_WIDTHS = (640, 1024, 1600)
BANNER_QUALITY = 76
EXTENSIONS = {".jpg", ".jpeg", ".png"}


def load(path):
    # exif_transpose fixes phone photos that would otherwise come out rotated.
    return ImageOps.exif_transpose(Image.open(path)).convert("RGB")


def convert_photo(path):
    image = load(path)
    image.thumbnail((PHOTO_MAX_SIDE, PHOTO_MAX_SIDE), Image.LANCZOS)
    target = path.with_name(path.stem.lower() + ".webp")
    image.save(target, "WEBP", quality=PHOTO_QUALITY, method=6)
    print(f"{path.name}  ({path.stat().st_size // 1024} KB)  ->  {target.name}  ({target.stat().st_size // 1024} KB)")


def convert_banner(path, output_base):
    image = load(path)
    base = Path(output_base)
    base.parent.mkdir(parents=True, exist_ok=True)
    for width in BANNER_WIDTHS:
        resized = image.resize((width, round(image.height * width / image.width)), Image.LANCZOS)
        max_height = round(width * 0.75)            # tall phone photos: keep a centred 4:3 band
        if resized.height > max_height:
            top = (resized.height - max_height) // 2
            resized = resized.crop((0, top, width, top + max_height))
        target = base.parent / f"{base.name}-{width}.webp"
        resized.save(target, "WEBP", quality=BANNER_QUALITY, method=6)
        print(f"saved {target}  ({target.stat().st_size // 1024} KB)")


def main():
    parser = argparse.ArgumentParser(description="Convert JPG/PNG images to WebP for the Velvet Crumb site.")
    parser.add_argument("source", help="an image file, or a folder of images")
    parser.add_argument("--banner", metavar="OUTPUT_BASE",
                        help="make 3 banner sizes, e.g. assets/images/banners/gifting (single image only)")
    args = parser.parse_args()
    source = Path(args.source)

    if args.banner:
        if not source.is_file():
            sys.exit("For --banner, give the path of ONE image file.")
        convert_banner(source, args.banner)
        return

    files = [source] if source.is_file() else sorted(p for p in source.rglob("*") if p.suffix.lower() in EXTENSIONS)
    if not files:
        sys.exit("No JPG/PNG images found.")
    for file in files:
        convert_photo(file)


if __name__ == "__main__":
    main()
