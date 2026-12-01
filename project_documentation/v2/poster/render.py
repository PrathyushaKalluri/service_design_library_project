"""Compile one poster graphic and export PDF, SVG (text as outlines, sharp at any zoom), PNG,
plus a preview on the poster background colour. Usage: python render.py name [preview_dir]"""
import os
import subprocess
import sys

import fitz
from PIL import Image

name = sys.argv[1]
prev = sys.argv[2] if len(sys.argv) > 2 else "."
here = os.path.dirname(os.path.abspath(__file__))
tect = r"d:\IIIT HYD\PDM\sem 3\service design\tools\tectonic\tectonic.exe"
r = subprocess.run([tect, "-X", "compile", name + ".tex"], cwd=here, capture_output=True, text=True)
errs = [l for l in (r.stdout + r.stderr).splitlines() if "error" in l.lower() and "fontconfig" not in l.lower()]
if errs:
    print("\n".join(errs[:6]))
    sys.exit(1)
d = fitz.open(os.path.join(here, name + ".pdf"))
p = d[0]
print(name, round(p.rect.width / 72 * 25.4, 1), "x", round(p.rect.height / 72 * 25.4, 1), "mm")
p.get_pixmap(dpi=300).save(os.path.join(here, name + ".png"))
open(os.path.join(here, name + ".svg"), "w", encoding="utf-8").write(p.get_svg_image(text_as_path=True))
pix = p.get_pixmap(dpi=int(sys.argv[3]) if len(sys.argv) > 3 else 150, alpha=True)
tmp = os.path.join(prev, name + "-a.png")
pix.save(tmp)
im = Image.open(tmp).convert("RGBA")
bg = Image.new("RGBA", im.size, (244, 241, 240, 255))
bg.alpha_composite(im)
bg.convert("RGB").save(os.path.join(prev, name + "-preview.png"))
