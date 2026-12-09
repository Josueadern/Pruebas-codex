"""Genera prototipo/index.html: versión navegable de una sola página con las fotos locales."""
import json, os, re, shutil
from PIL import Image
os.makedirs("prototipo/f", exist_ok=True); k = 0
d = json.load(open("data/coches.json", encoding="utf8"))
def tipo(c):  # carrocería deducida del modelo; en la web real será un campo del panel
    m, f = c["modelo"].lower(), "furgonetas" in c["categorias"]
    if f: return "Furgoneta de pasajeros" if (c["plazas"] or 0) >= 5 else "Furgoneta de carga"
    if re.search(r"gla|xc\d|q\d|x\d|arona|clase g", m): return "SUV"
    if re.search(r"touring|a6", m): return "Berlina o familiar"
    return "Compacto"
for i, c in enumerate(d):
    c["slug"] = re.sub(r"[^a-z0-9-]+", "-", c["slug"])
    ok = [f"prototipo/fotos/{i}-{n}.jpg" for n in range(len(c["fotos"])) if os.path.exists(f"prototipo/fotos/{i}-{n}.jpg")]
    c["fotos"] = []
    c["tipo"] = tipo(c)
    for src in ok:  # nombres correlativos para publicar
        k += 1; shutil.copyfile(src, f"prototipo/f/{k:03d}.jpg"); c["fotos"].append(f"f/{k:03d}.jpg")
    # miniatura de la portada para listas y buscador
    c["mini"] = f"f/m{i:02d}.jpg"; im = Image.open(ok[0]).convert("RGB"); im.thumbnail((480, 480)); im.save("prototipo/" + c["mini"], quality=72, optimize=True)
# estados de EJEMPLO para enseñar cómo se ven; en la web real los marca el empleado en el panel
d[27]["estado"], d[22]["estado"] = "vendido", "reservado"
css = open("app/globals.css", encoding="utf8").read().replace('"Archivo Variable"', '"Archivo"')
css += """
.galeria-pista { display: flex; height: 100%; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; }
.galeria-pista::-webkit-scrollbar { display: none; }
.galeria-pista img { flex: 0 0 100%; min-width: 0; scroll-snap-align: start; }
[hidden] { display: none !important; }
"""
css += open("scripts/prototipo-premium.css", encoding="utf8").read()
js = open("scripts/prototipo.js", encoding="utf8").read().replace("__DATOS__", json.dumps(d, ensure_ascii=False))
html = f"""<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Enrique Cruz Automóviles: prototipo de la nueva web</title>
<meta name="claude:search" content="Prototipo navegable de la web de un concesionario de coches de ocasión. Tiene portada con buscador, catálogo con filtros por marca, precio, kilómetros, combustible y cambio, y fichas de vehículo con galería de fotos, características y calculadora de cuota. Diseño en rojo, negro y blanco. Web de compraventa de coches, car dealership website.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&display=swap">
<style>{css}</style>
</head>
<body>
<div id="app"></div>
<script>{js}</script>
</body>
</html>"""
open("prototipo/index.html", "w", encoding="utf8").write(html)
print(len(html), sum(len(c["fotos"]) for c in d))
