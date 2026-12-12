"""Make restrained WebP derivatives while preserving the supplied JPEG originals."""
import sys
from pathlib import Path
from shutil import copy2
from PIL import Image, ImageEnhance, ImageOps, ImageFilter

source = Path(sys.argv[1])
root = Path(__file__).resolve().parents[1] / 'src' / 'assets' / 'images'
photos = [
    ('Whasdasd.06.jpeg', 'hero', 'atelier-masa-de-lucru'),
    ('WhatsApp Imasdas2-10 at 12.29.07.jpeg', 'equipment', 'microscop-atelier'),
    ('WhatsAppsdasd at 12.29.06.jpeg', 'store', 'interior-magazin'),
]

for filename, folder, stem in photos:
    target = root / folder
    target.mkdir(parents=True, exist_ok=True)
    original = target / f'{stem}-original.jpeg'
    copy2(source / filename, original)
    with Image.open(original) as opened:
        image = ImageOps.exif_transpose(opened).convert('RGB')
        image = ImageEnhance.Brightness(image).enhance(1.045)
        image = ImageEnhance.Contrast(image).enhance(1.035)
        image = image.filter(ImageFilter.UnsharpMask(radius=1.1, percent=65, threshold=3))
        for width in (960, 1600):
            resized = image if image.width == width else image.resize((width, round(image.height * width / image.width)), Image.Resampling.LANCZOS)
            resized.save(target / f'{stem}-{width}.webp', 'WEBP', quality=87, method=6)
        print(f'{stem}: {image.width}x{image.height}')
