#!/usr/bin/env python3
"""Extrait les pages du PDF « Coran simplifié et illustré » en images webp légères.

Usage : python3 coran-illustre/outils/extraire_pages.py "Coran Simplifié et Illustré.pdf" [premiere] [derniere]
Sortie : coran-illustre/pages/NNN.webp (grande, 1080 px de large) et coran-illustre/mini/NNN.webp (vignette).
Nécessite pdftoppm (poppler) et Pillow.
"""
import subprocess, sys, tempfile, pathlib
from PIL import Image

pdf = sys.argv[1]
debut = int(sys.argv[2]) if len(sys.argv) > 2 else 1
fin = int(sys.argv[3]) if len(sys.argv) > 3 else None
racine = pathlib.Path(__file__).resolve().parent.parent
(racine / "pages").mkdir(exist_ok=True)
(racine / "mini").mkdir(exist_ok=True)

with tempfile.TemporaryDirectory() as tmp:
    cmd = ["pdftoppm", "-png", "-scale-to-x", "1080", "-scale-to-y", "-1", "-f", str(debut)]
    if fin: cmd += ["-l", str(fin)]
    subprocess.run(cmd + [pdf, f"{tmp}/p"], check=True)
    for f in sorted(pathlib.Path(tmp).glob("p-*.png")):
        n = int(f.stem.split("-")[1])
        im = Image.open(f).convert("RGB")
        im.save(racine / "pages" / f"{n:03d}.webp", "WEBP", quality=72, method=6)
        mini = im.copy(); mini.thumbnail((300, 400), Image.LANCZOS)
        mini.save(racine / "mini" / f"{n:03d}.webp", "WEBP", quality=70, method=6)
        print(n, end=" ", flush=True)
print()
