from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / '.reference/python'))
from PIL import Image, ImageFilter

output = ROOT / 'public/images/developer'
output.mkdir(parents=True, exist_ok=True)
logo = Image.open(ROOT / 'uploads/ChatGPT Image May 22, 2026, 11_25_43 AM.png').convert('RGBA')
alpha = Image.new('L', logo.size)
alpha.putdata([
    255 if max(r, g, b) > 57 or (max(r, g, b) - min(r, g, b) > 24 and max(r, g, b) > 42) else 0
    for r, g, b, _ in logo.getdata()
])
logo.putalpha(alpha.filter(ImageFilter.GaussianBlur(0.35)))
regions = {
    'mark': (490, 388, 766, 596),
    'wordmark': (116, 630, 1143, 803),
    'lockup': (116, 388, 1143, 872),
}
for name, bounds in regions.items():
    crop = logo.crop(bounds)
    if name == 'mark':
        square = Image.new('RGBA', (320, 320))
        crop.thumbnail((270, 250), Image.Resampling.LANCZOS)
        square.alpha_composite(crop, ((320-crop.width)//2, (320-crop.height)//2))
        crop = square
    for width in ([32, 64, 128, 256, 320] if name == 'mark' else [256, 512, 1024]):
        image = crop.resize((width, round(crop.height * width / crop.width)), Image.Resampling.LANCZOS)
        image.save(output / f'exodus-{name}-{width}.webp', quality=96, method=6)
        if name == 'mark' and width in [32, 128]:
            image.save(output / f'exodus-{name}-{width}.png')

# Keep the supplied photograph intact. The hero uses a soft CSS vignette.
photo = Image.open(ROOT / 'uploads/Gemini_Generated_Image_z24057z24057z240 (1).jpg').convert('RGB')
photo.save(output / 'exodus-portrait.webp', quality=93, method=6)
avatar = photo.crop((145, 137, 650, 785))
avatar.thumbnail((160, 205), Image.Resampling.LANCZOS)
avatar.save(output / 'exodus-avatar.webp', quality=93, method=6)

# public/images/developer/form-object.webp is a retained original render used
# only inside the labeled store concept. Its larger source file was removed
# during cleanup, so this script no longer regenerates it.
print('Prepared the supplied logo and portrait derivatives.')
