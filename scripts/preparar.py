"""Convierte los coches de la web antigua (data/coches-web-antigua.json) en data/coches.json,
el surtido inicial de la web nueva: direcciones limpias, tipo de carrocería y fotos en public/fotos."""
import json, os, re, shutil, unicodedata
d = json.load(open("data/coches-web-antigua.json", encoding="utf8"))
def plano(s):
    s = unicodedata.normalize("NFD", str(s).lower()); s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")
def tipo(c):
    m, f = c["modelo"].lower(), "furgonetas" in c["categorias"]
    if f: return "Furgoneta de pasajeros" if (c["plazas"] or 0) >= 5 else "Furgoneta de carga"
    if re.search(r"gla|xc\d|q\d|x\d|arona|clase g", m): return "SUV"
    if re.search(r"touring|a6", m): return "Berlina o familiar"
    return "Compacto"
vistos, out = {}, []
for i, c in enumerate(d):
    base = plano(f'{c["marca"]} {c["modelo"]} {c["anio"] or ""}'); vistos[base] = vistos.get(base, 0) + 1
    slug = base if vistos[base] == 1 else f"{base}-{vistos[base]}"
    fotos = []
    for n in range(len(c["fotos"])):
        src = f"prototipo/fotos/{i}-{n}.jpg"
        if os.path.exists(src):
            dst = f"fotos/{i:02d}-{n:02d}.jpg"; shutil.copyfile(src, "public/" + dst); fotos.append("/" + dst)
    out.append({**c, "slug": slug, "slugAntiguo": c["slug"], "tipo": tipo(c), "estado": "proximamente" if c["proximamente"] else "disponible", "fotos": fotos})
    out[-1].pop("proximamente")
json.dump(out, open("data/coches.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
print(len(out), sum(len(c["fotos"]) for c in out), [c["slug"] for c in out][:6])
