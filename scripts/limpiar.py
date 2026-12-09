"""Convierte los coches leídos del WordPress actual (raw.json) en data/coches.json."""
import json, re, sys, unicodedata
raw = json.load(open(sys.argv[1], encoding="utf8"))
MARCAS = [("MERCEDES-BENZ","Mercedes-Benz"),("MERCEDES BENZ","Mercedes-Benz"),("MERCEDES","Mercedes-Benz"),
 ("VOLKSWAGEN","Volkswagen"),("RENAULT","Renault"),("PEUGEOT","Peugeot"),("HYUNDAI","Hyundai"),("VOLVO","Volvo"),
 ("OPEL","Opel"),("FORD","Ford"),("SEAT","SEAT"),("AUDI","Audi"),("BMW","BMW"),("MINI","MINI")]
BAJAR = {"POLO","LINE","VITO","JOHN"}
FIJAS = {"XDRIVE":"xDrive","SDRIVE18I":"sDrive18i","TSFI":"TFSI","KLASS":"Klass","E":"e"}
def modelo(s):
    out=[]
    for w in s.split():
        u=w.upper()
        if u in FIJAS: out.append(FIJAS[u])
        elif (len(u)>=5 and u.isalpha()) or u in BAJAR: out.append(u.capitalize())
        else: out.append(w)
    return " ".join(out)
def num(s):
    d=re.sub(r"\D","",s or ""); return int(d) if d else None
def comb(s):
    t=unicodedata.normalize("NFD",(s or "").lower()); t="".join(c for c in t if unicodedata.category(c)!="Mn")
    if "enchuf" in t or "e/g" in t: return "Híbrido enchufable"
    if "hibrid" in t: return "Híbrido"
    if "dies" in t: return "Diésel"
    if "gasol" in t: return "Gasolina"
    return None
out=[]
for d in raw:
    t=d["titulo"]
    nombre=re.split(r"\s*(?:\.?\s*[-–]\s*)?\d{1,3}\.\d{3}|\s+de ocasión", t)[0].strip(" .-–")
    marca="";resto=nombre
    for k,v in MARCAS:
        if nombre.upper().startswith(k): marca=v; resto=nombre[len(k):].strip(); break
    c=dict(slug=d["slug"], marca=marca, modelo=modelo(resto), fecha=d["fecha"], categorias=d["categorias"],
      proximamente=d["proximamente"], precio=d["precio"], anio=num(d["anio"]), km=num(d["km"]),
      color=(d["color"] or "").capitalize() or None,
      cambio=("Automático" if "auto" in (d["cambio"] or "").lower() else "Manual") if d["cambio"] else None,
      combustible=comb(d["combustible"]), potencia=num(d["potencia"]), cilindrada=num(d["cilindrada"]),
      traccion=d["traccion"], caja=d["caja"], puertas=num(d["puertas"]), plazas=num(d["plazas"]),
      garantiaMeses=num(d["garantia"]), fotos=d["fotos"])
    if "serie-2" in c["slug"]:  # ficha con formato distinto en la web actual
        c.update(precio=32990, anio=2019, km=63000, combustible="Diésel", cambio="Manual", potencia=150, garantiaMeses=24, modelo="Serie 2")
    if c["anio"] and not 1990<=c["anio"]<=2027: c["anio"]=None
    out.append(c)
json.dump(out, open(sys.argv[2],"w",encoding="utf8"), ensure_ascii=False, indent=1)
for c in out: print(c["marca"],"|",c["modelo"],"|",c["precio"],c["anio"],c["km"],c["combustible"],c["cambio"],c["potencia"],c["garantiaMeses"],c["traccion"],c["caja"])
