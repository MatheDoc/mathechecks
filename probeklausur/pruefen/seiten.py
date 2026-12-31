"""Übersichtsbilder der fertigen PDFs (je 8 Seiten) nach _pilot/_seiten/. Vorher: bash pdf.sh <nr>.

python pruefen/seiten.py 43 44
"""
import sys
from pathlib import Path
import pymupdf
from PIL import Image

PILOT = Path(__file__).resolve().parent.parent / "_pilot"
ZIEL = PILOT / "_seiten"
ZIEL.mkdir(parents=True, exist_ok=True)
for nr in sys.argv[1:]:
    ordner = next(PILOT.glob(nr + "-*"))
    for typ in "SL":
        bilder = []
        for seite in pymupdf.open(ordner / f"klausur_{typ}.pdf"):
            px = seite.get_pixmap(dpi=100)
            bilder.append(Image.frombytes("RGB", (px.width, px.height), px.samples))
        w, h = bilder[0].size
        for t in range(0, len(bilder), 8):
            gruppe = bilder[t:t + 8]
            blatt = Image.new("RGB", (w * 4, h * ((len(gruppe) + 3) // 4)), "white")
            for j, im in enumerate(gruppe):
                blatt.paste(im, ((j % 4) * w, (j // 4) * h))
            blatt.resize((int(blatt.width * .62), int(blatt.height * .62))).save(ZIEL / f"{nr}-{typ}{t // 8}.png")
        print(ordner.name, typ, len(bilder), "Seiten")
