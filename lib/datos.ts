import inicial from "@/data/coches.json";
import type { Coche, Datos } from "./tipos";

// Los coches salen de Firebase. Mientras no esté conectado (o si falla), se usa el surtido inicial del repositorio,
// para que la web nunca se quede vacía.
const PROYECTO = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID, CLAVE = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
const EMULADOR = process.env.NEXT_PUBLIC_FIREBASE_EMULADOR === "1";   // pruebas en local
const RESPALDO: Datos = { coches: inicial as Coche[], tin: 8.99 };

type Valor = Record<string, unknown>;
const valor = (v: Valor): unknown =>
  "stringValue" in v ? v.stringValue : "integerValue" in v ? Number(v.integerValue) : "doubleValue" in v ? v.doubleValue : "booleanValue" in v ? v.booleanValue
  : "timestampValue" in v ? v.timestampValue : "arrayValue" in v ? ((v.arrayValue as { values?: Valor[] }).values || []).map(valor)
  : "mapValue" in v ? campos((v.mapValue as { fields?: Record<string, Valor> }).fields || {}) : null;
const campos = (f: Record<string, Valor>) => Object.fromEntries(Object.entries(f).map(([k, v]) => [k, valor(v)]));

async function pide(ruta: string) {
  const r = await fetch(`${EMULADOR ? "http://127.0.0.1:8080" : "https://firestore.googleapis.com"}/v1/projects/${PROYECTO}/databases/(default)/documents/${ruta}${ruta.includes("?") ? "&" : "?"}key=${CLAVE}`,
    { next: { revalidate: 300, tags: ["coches"] } });
  if (!r.ok) throw new Error(`Firestore ${r.status}`);
  return r.json();
}
const num = (x: unknown) => (typeof x === "number" && isFinite(x) ? x : null), txt = (x: unknown) => (typeof x === "string" && x.trim() ? x.trim() : null);
function limpia(d: Record<string, unknown>, id: string): Coche {
  const estado = ["disponible", "proximamente", "reservado", "vendido"].includes(d.estado as string) ? (d.estado as Coche["estado"]) : "disponible";
  return {
    slug: id, slugAntiguo: txt(d.slugAntiguo) || undefined, marca: txt(d.marca) || "", modelo: txt(d.modelo) || "", fecha: txt(d.fecha) || "2000-01-01",
    categorias: Array.isArray(d.categorias) ? d.categorias.filter((x): x is string => typeof x === "string") : [], tipo: txt(d.tipo) || "Compacto", estado, destacado: d.destacado === true,
    precio: num(d.precio), anio: num(d.anio), km: num(d.km), color: txt(d.color), cambio: txt(d.cambio), combustible: txt(d.combustible), potencia: num(d.potencia), cilindrada: num(d.cilindrada),
    traccion: txt(d.traccion), caja: txt(d.caja), puertas: num(d.puertas), plazas: num(d.plazas), garantiaMeses: num(d.garantiaMeses),
    fotos: Array.isArray(d.fotos) ? d.fotos.filter((x): x is string => typeof x === "string") : [],
  };
}

export async function cargaDatos(): Promise<Datos> {
  if (!PROYECTO || !CLAVE) return RESPALDO;
  try {
    const coches: Coche[] = []; let pagina = "";
    do {
      const r = await pide(`coches?pageSize=300${pagina ? `&pageToken=${pagina}` : ""}`);
      for (const d of r.documents || []) coches.push(limpia(campos(d.fields || {}), d.name.split("/").pop()));
      pagina = r.nextPageToken || "";
    } while (pagina);
    if (!coches.length) return RESPALDO;
    coches.sort((a, b) => b.fecha.localeCompare(a.fecha));
    let tin = RESPALDO.tin;
    try { const a = campos((await pide("ajustes/web")).fields || {}); if (typeof a.tin === "number" && a.tin >= 0 && a.tin < 30) tin = a.tin; } catch {}
    return { coches: coches.filter((c) => c.marca && c.modelo), tin };
  } catch (e) { console.error("No se pudieron leer los coches de Firebase; se usa el surtido inicial.", e); return RESPALDO; }
}
