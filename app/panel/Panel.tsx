"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { User } from "firebase/auth";
import { app, bd, EMULADOR, hayFirebase } from "@/lib/firebase";
import type { Coche, Estado } from "@/lib/tipos";

type Solicitud = { id: string; nombre: string; telefono: string; coche: string; slug: string; fecha: string; atendida: boolean };
type Foto = { url: string; archivo?: Blob };   // url definitiva, o vista previa mientras no se ha subido
type Borrador = Omit<Coche, "fotos"> & { fotos: Foto[]; nuevo: boolean };

const ESTADOS: [Estado, string][] = [["disponible", "A la venta"], ["proximamente", "Llega pronto"], ["reservado", "Reservado"], ["vendido", "Vendido"]];
const TIPOS = ["Compacto", "Berlina o familiar", "SUV", "Furgoneta de carga", "Furgoneta de pasajeros"];
const COMBUSTIBLES = ["Gasolina", "Diésel", "Híbrido", "Híbrido enchufable", "Eléctrico"];
const CATEGORIAS: [string, string][] = [["premium", "Premium"], ["furgonetas", "Furgonetas"], ["oportunidades", "Oportunidades"]];
const PASOS = ["Fotos", "Lo básico", "Detalles", "Publicar"];
const euros = (n: number | null) => (n == null ? "Sin precio" : n.toLocaleString("es-ES") + " €");
const slugDe = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const hoy = () => new Date().toISOString().slice(0, 10);
const VACIO: Borrador = { nuevo: true, slug: "", marca: "", modelo: "", fecha: "", categorias: [], tipo: "Compacto", estado: "disponible", destacado: false, precio: null, anio: null, km: null,
  color: null, cambio: "Manual", combustible: "Gasolina", potencia: null, cilindrada: null, traccion: null, caja: null, puertas: 5, plazas: 5, garantiaMeses: 12, fotos: [] };
const ERRORES: Record<string, string> = {
  "auth/invalid-credential": "El correo o la contraseña no son correctos.", "auth/wrong-password": "El correo o la contraseña no son correctos.", "auth/user-not-found": "El correo o la contraseña no son correctos.", "auth/user-disabled": "Este usuario está desactivado.", "auth/invalid-email": "Ese correo no es válido.", "auth/too-many-requests": "Demasiados intentos. Espera unos minutos.",
  "auth/network-request-failed": "No hay conexión a internet.", "permission-denied": "Tu usuario no tiene permiso para hacer eso.",
};
const mensaje = (e: unknown) => ERRORES[(e as { code?: string })?.code || ""] || "Algo ha fallado. Inténtalo otra vez; si sigue igual, avisa a quien lleva la web.";

async function sesion() {
  const a = await import("firebase/auth"), auth = a.getAuth(app());
  if (EMULADOR && !auth.emulatorConfig) a.connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
  return { a, auth };
}
async function almacen() {
  const s = await import("firebase/storage"), st = s.getStorage(app());
  if (EMULADOR && !(globalThis as { __stEmu?: boolean }).__stEmu) { s.connectStorageEmulator(st, "127.0.0.1", 9199); (globalThis as { __stEmu?: boolean }).__stEmu = true; }
  return { s, st };
}
// Reduce la foto en el propio móvil antes de subirla: sube rápido y no gasta datos
async function reduce(archivo: File): Promise<Blob> {
  const img = await createImageBitmap(archivo), k = Math.min(1, 1600 / Math.max(img.width, img.height));
  const c = document.createElement("canvas"); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
  c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
  return new Promise((ok, mal) => c.toBlob((b) => (b ? ok(b) : mal(new Error("foto"))), "image/jpeg", 0.85));
}

export default function Panel({ inicial }: { inicial: Coche[] }) {
  const [usuario, setUsuario] = useState<User | null | undefined>(undefined);
  const [vista, setVista] = useState<"coches" | "solicitudes" | "ajustes">("coches");
  const [coches, setCoches] = useState<Coche[] | null>(null);
  const [solicitudes, setSolicitudes] = useState<Solicitud[]>([]);
  const [tin, setTin] = useState("8.99");
  const [editando, setEditando] = useState<Borrador | null>(null);
  const [aviso, setAviso] = useState<{ texto: string; mal?: boolean } | null>(null);
  const [ocupado, setOcupado] = useState("");
  const avisoT = useRef<ReturnType<typeof setTimeout>>(undefined);
  const di = useCallback((texto: string, mal?: boolean) => { if (!texto) return setAviso(null); setAviso({ texto, mal }); clearTimeout(avisoT.current); avisoT.current = setTimeout(() => setAviso(null), mal ? 8000 : 3500); }, []);

  useEffect(() => { if (!hayFirebase) return; let fin = () => {}; sesion().then(({ a, auth }) => { fin = a.onAuthStateChanged(auth, setUsuario); }); return () => fin(); }, []);

  const carga = useCallback(async () => {
    const { f, db } = await bd();
    const [c, s, a] = await Promise.all([f.getDocs(f.collection(db, "coches")), f.getDocs(f.collection(db, "solicitudes")), f.getDoc(f.doc(db, "ajustes", "web"))]);
    setCoches(c.docs.map((d) => ({ ...(d.data() as Coche), slug: d.id })).sort((x, y) => (y.fecha || "").localeCompare(x.fecha || "")));
    setSolicitudes(s.docs.map((d) => ({ ...(d.data() as Solicitud), id: d.id })).sort((x, y) => (y.fecha || "").localeCompare(x.fecha || "")));
    if (typeof a.data()?.tin === "number") setTin(String(a.data()!.tin));
  }, []);
  useEffect(() => { if (usuario) carga().catch((e) => di(mensaje(e), true)); }, [usuario, carga, di]);

  // Avisa a la web pública de que hay cambios, para que se vean al momento
  const publica = useCallback(async () => { try { await fetch("/api/revalidar", { method: "POST", headers: { authorization: "Bearer " + (await usuario!.getIdToken()) } }); } catch {} }, [usuario]);
  const haz = useCallback(async (que: string, tarea: () => Promise<void>, hecho: string) => {
    setOcupado(que); try { await tarea(); await carga(); await publica(); di(hecho); return true; } catch (e) { console.error(e); di(mensaje(e), true); return false; } finally { setOcupado(""); }
  }, [carga, publica, di]);

  if (!hayFirebase) return <main className="panel"><div className="p-caja"><h1>Panel de Enrique Cruz Automóviles</h1><p>El panel se activa cuando la web esté conectada a Firebase. Los pasos están en el archivo README del proyecto.</p><a className="boton" href="/">Volver a la web</a></div></main>;
  if (usuario === undefined) return <main className="panel"><p className="p-espera">Cargando…</p></main>;
  if (!usuario) return <Entrada di={di} aviso={aviso} />;

  const cambiaEstado = (c: Coche, estado: Estado) => haz(c.slug, async () => { const { f, db } = await bd(); await f.updateDoc(f.doc(db, "coches", c.slug), { estado }); }, `${c.marca} ${c.modelo}: ${ESTADOS.find(([k]) => k === estado)![1].toLowerCase()}`);
  const borra = (c: Coche) => {
    if (!confirm(`¿Borrar el ${c.marca} ${c.modelo}? Desaparece de la web y no se puede deshacer.\n\nSi se ha vendido, es mejor marcarlo como «Vendido».`)) return;
    haz(c.slug, async () => {
      const { f, db } = await bd(); await f.deleteDoc(f.doc(db, "coches", c.slug));
      const { s, st } = await almacen(); await Promise.allSettled(c.fotos.filter((u) => u.startsWith("http")).map((u) => s.deleteObject(s.ref(st, u))));
    }, "Coche borrado");
  };
  const importa = () => haz("importar", async () => { const { f, db } = await bd(); for (const c of inicial) { const { slug, ...resto } = c; await f.setDoc(f.doc(db, "coches", slug), resto); } }, `${inicial.length} coches cargados`);
  const guarda = async (b: Borrador) => {
    const ok = await haz("guardar", async () => {
      const { f, db } = await bd();
      let slug = b.slug;
      if (b.nuevo) { const base = slugDe(`${b.marca} ${b.modelo} ${b.anio || ""}`) || "coche"; slug = base; for (let n = 2; coches!.some((c) => c.slug === slug); n++) slug = `${base}-${n}`; }
      const { s, st } = await almacen(), fotos: string[] = [];
      for (const [i, ft] of b.fotos.entries()) {
        if (!ft.archivo) { fotos.push(ft.url); continue; }
        setOcupado(`Subiendo foto ${i + 1} de ${b.fotos.length}…`);
        const r = s.ref(st, `coches/${slug}/${Date.now()}-${i}.jpg`); await s.uploadBytes(r, ft.archivo, { contentType: "image/jpeg", cacheControl: "public, max-age=31536000" }); fotos.push(await s.getDownloadURL(r));
      }
      const { nuevo, slug: _s, fotos: _f, ...datos } = b; void nuevo; void _s; void _f;
      await f.setDoc(f.doc(db, "coches", slug), { ...datos, fecha: b.fecha || hoy(), fotos });
    }, b.nuevo ? "Coche publicado en la web" : "Cambios guardados");
    if (ok) setEditando(null);
  };
  const pendientes = solicitudes.filter((s) => !s.atendida).length;

  return (
    <main className="panel">
      <header className="p-cab">
        <strong>Panel</strong>
        <nav>
          {([["coches", "Coches"], ["solicitudes", `Llamadas${pendientes ? ` (${pendientes})` : ""}`], ["ajustes", "Ajustes"]] as const).map(([k, t]) => <button key={k} aria-pressed={vista === k && !editando} onClick={() => { setEditando(null); setVista(k); }}>{t}</button>)}
        </nav>
        <button className="p-salir" onClick={async () => { const { a, auth } = await sesion(); a.signOut(auth); }}>Salir</button>
      </header>
      {aviso && <p className={"p-aviso" + (aviso.mal ? " mal" : "")} role="status">{aviso.texto}</p>}
      {ocupado && ocupado.startsWith("Subiendo") && <p className="p-aviso" role="status">{ocupado}</p>}

      {editando ? <Editor b={editando} marcas={[...new Set((coches || []).map((c) => c.marca))].sort()} ocupado={!!ocupado} guarda={guarda} cancela={() => setEditando(null)} di={di} />
      : vista === "coches" ? <Lista coches={coches} ocupado={ocupado} nuevo={() => setEditando({ ...VACIO })} edita={(c) => setEditando({ ...c, nuevo: false, fotos: c.fotos.map((url) => ({ url })) })} cambiaEstado={cambiaEstado} borra={borra} importa={importa} nInicial={inicial.length} />
      : vista === "solicitudes" ? (
        <section className="p-caja">
          <h1>Clientes que piden que les llamen</h1>
          {!solicitudes.length && <p>Todavía no hay ninguna. Aparecen aquí cuando alguien rellena «¿Prefieres que te llamemos?» en la ficha de un coche.</p>}
          <ul className="p-sol">{solicitudes.map((s) => (
            <li key={s.id} className={s.atendida ? "hecha" : ""}>
              <div><b>{s.nombre}</b> <a href={`tel:${s.telefono}`}>{s.telefono}</a><small>{s.coche || "Sin coche concreto"} · {isNaN(Date.parse(s.fecha)) ? "" : new Date(s.fecha).toLocaleString("es-ES", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</small></div>
              <div className="p-fila">
                {!s.atendida && <button className="boton" disabled={!!ocupado} onClick={() => haz(s.id, async () => { const { f, db } = await bd(); await f.updateDoc(f.doc(db, "solicitudes", s.id), { atendida: true }); }, "Marcada como atendida")}>Ya le he llamado</button>}
                <button className="boton boton-2" disabled={!!ocupado} onClick={() => confirm("¿Borrar esta solicitud?") && haz(s.id, async () => { const { f, db } = await bd(); await f.deleteDoc(f.doc(db, "solicitudes", s.id)); }, "Solicitud borrada")}>Borrar</button>
              </div>
            </li>))}</ul>
        </section>
      ) : (
        <section className="p-caja">
          <h1>Ajustes</h1>
          <label className="p-campo">Interés de la financiación (% anual)<small>Con este número se calculan las cuotas «desde X €/mes» de toda la web. Pon el que os dé la financiera.</small>
            <input inputMode="decimal" value={tin} onChange={(e) => setTin(e.target.value)} /></label>
          <button className="boton" disabled={!!ocupado} onClick={() => { const n = Number(tin.replace(",", ".")); if (!(n >= 0 && n < 30)) return di("Pon un número entre 0 y 30, por ejemplo 8,99.", true); haz("tin", async () => { const { f, db } = await bd(); await f.setDoc(f.doc(db, "ajustes", "web"), { tin: n }, { merge: true }); }, "Interés guardado"); }}>Guardar</button>
        </section>
      )}
    </main>
  );
}

function Entrada({ di, aviso }: { di: (t: string, mal?: boolean) => void; aviso: { texto: string; mal?: boolean } | null }) {
  const [correo, setCorreo] = useState(""), [clave, setClave] = useState(""), [espera, setEspera] = useState(false);
  return (
    <main className="panel"><form className="p-caja p-entrada" onSubmit={async (e) => { e.preventDefault(); setEspera(true); try { const { a, auth } = await sesion(); await a.signInWithEmailAndPassword(auth, correo.trim(), clave); } catch (x) { di(mensaje(x), true); } finally { setEspera(false); } }}>
      <h1>Panel de Enrique Cruz Automóviles</h1>
      <p>Para añadir coches, cambiar precios o marcarlos como vendidos.</p>
      {aviso && <p className={"p-aviso" + (aviso.mal ? " mal" : "")} role="alert">{aviso.texto}</p>}
      <label className="p-campo">Correo<input type="email" autoComplete="username" required value={correo} onChange={(e) => setCorreo(e.target.value)} /></label>
      <label className="p-campo">Contraseña<input type="password" autoComplete="current-password" required value={clave} onChange={(e) => setClave(e.target.value)} /></label>
      <button className="boton" disabled={espera}>{espera ? "Entrando…" : "Entrar"}</button>
    </form></main>
  );
}

function Lista({ coches, ocupado, nuevo, edita, cambiaEstado, borra, importa, nInicial }: { coches: Coche[] | null; ocupado: string; nuevo: () => void; edita: (c: Coche) => void; cambiaEstado: (c: Coche, e: Estado) => void; borra: (c: Coche) => void; importa: () => void; nInicial: number }) {
  const [q, setQ] = useState("");
  const l = useMemo(() => (coches || []).filter((c) => `${c.marca} ${c.modelo}`.toLowerCase().includes(q.toLowerCase())), [coches, q]);
  if (!coches) return <p className="p-espera">Cargando coches…</p>;
  return (
    <section>
      <div className="p-barra"><h1>{coches.length} coches</h1><button className="boton" onClick={nuevo}>+ Añadir coche</button></div>
      {!coches.length && <div className="p-caja"><p><b>El panel está vacío.</b> Puedes cargar de una vez los {nInicial} coches que había en la web antigua y seguir desde ahí.</p><button className="boton" disabled={!!ocupado} onClick={importa}>{ocupado === "importar" ? "Cargando…" : `Cargar los ${nInicial} coches`}</button></div>}
      {coches.length > 8 && <input className="p-busca" type="search" placeholder="Buscar por marca o modelo" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar coche" />}
      <ul className="p-lista">{l.map((c) => (
        <li key={c.slug} className={"e-" + c.estado}>
          {c.fotos[0] ? <img src={c.fotos[0].startsWith("/") ? `/_next/image?url=${encodeURIComponent(c.fotos[0])}&w=256&q=75` : c.fotos[0]} alt="" loading="lazy" /> : <span className="p-sinfoto">Sin foto</span>}
          <div className="p-datos"><b>{c.marca} {c.modelo}</b><small>{[c.anio, c.km != null && c.km.toLocaleString("es-ES") + " km", euros(c.precio)].filter(Boolean).join(" · ")}</small></div>
          <label className="p-estado"><span>Estado</span><select value={c.estado} disabled={!!ocupado} onChange={(e) => cambiaEstado(c, e.target.value as Estado)}>{ESTADOS.map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select></label>
          <div className="p-fila"><button className="boton boton-2" onClick={() => edita(c)}>Editar</button><a className="boton boton-2" href={`/coches/${c.slug}`} target="_blank" rel="noopener noreferrer">Ver</a><button className="boton boton-2 p-borrar" disabled={!!ocupado} onClick={() => borra(c)}>Borrar</button></div>
        </li>))}</ul>
    </section>
  );
}

function Editor({ b: inicial, marcas, ocupado, guarda, cancela, di }: { b: Borrador; marcas: string[]; ocupado: boolean; guarda: (b: Borrador) => void; cancela: () => void; di: (t: string, mal?: boolean) => void }) {
  const [b, setB] = useState(inicial), [paso, setPaso] = useState(0);
  const pon = <K extends keyof Borrador>(k: K, v: Borrador[K]) => setB((x) => ({ ...x, [k]: v }));
  const numero = (k: "precio" | "anio" | "km" | "potencia" | "cilindrada" | "puertas" | "plazas", etiqueta: string, ayuda?: string) => (
    <label className="p-campo">{etiqueta}{ayuda && <small>{ayuda}</small>}<input inputMode="numeric" value={b[k] ?? ""} onChange={(e) => { const n = e.target.value.replace(/\D/g, ""); pon(k, n ? Number(n) : null); }} /></label>);
  const texto = (k: "marca" | "modelo" | "color" | "caja" | "traccion", etiqueta: string, ayuda?: string, lista?: string) => (
    <label className="p-campo">{etiqueta}{ayuda && <small>{ayuda}</small>}<input value={b[k] ?? ""} list={lista} onChange={(e) => pon(k, e.target.value)} /></label>);
  const elige = (k: "tipo" | "combustible" | "cambio", etiqueta: string, ops: string[]) => (
    <label className="p-campo">{etiqueta}<select value={b[k] ?? ""} onChange={(e) => pon(k, e.target.value)}>{ops.map((o) => <option key={o}>{o}</option>)}</select></label>);
  const anade = async (archivos: FileList | null) => {
    if (!archivos?.length) return; const nuevas: Foto[] = [];
    for (const a of Array.from(archivos)) { try { const r = await reduce(a); nuevas.push({ url: URL.createObjectURL(r), archivo: r }); } catch { di(`No se ha podido leer «${a.name}». Prueba con otra foto.`, true); } }
    setB((x) => ({ ...x, fotos: [...x.fotos, ...nuevas] }));
  };
  const mueve = (i: number, a: number) => setB((x) => { const f = [...x.fotos], [m] = f.splice(i, 1); f.splice(a, 0, m); return { ...x, fotos: f }; });
  const falta = !b.marca.trim() ? "la marca" : !b.modelo.trim() ? "el modelo" : null;
  const sigue = () => { if (paso === 1 && falta) return di(`Falta ${falta}.`, true); di(""); setPaso(paso + 1); window.scrollTo(0, 0); };

  return (
    <section className="p-caja p-editor">
      <h1>{b.nuevo ? "Añadir coche" : `${inicial.marca} ${inicial.modelo}`}</h1>
      <ol className="p-pasos">{PASOS.map((t, i) => <li key={t} aria-current={i === paso ? "step" : undefined} className={i < paso ? "hecho" : ""}><button type="button" onClick={() => (i <= paso || !falta) && setPaso(i)}><span>{i + 1}</span>{t}</button></li>)}</ol>

      {paso === 0 && <>
        <p className="p-guia"><b>La primera foto es la portada.</b> La que mejor funciona: el coche de tres cuartos por delante, entero y con luz de día. Después, lateral, trasera, interior, maletero y cuadro. Con 8 o más fotos la ficha enseña un recorrido del coche.</p>
        <label className="p-sube">+ Añadir fotos<input type="file" accept="image/*" multiple onChange={(e) => { anade(e.target.files); e.target.value = ""; }} /></label>
        <ul className="p-fotos">{b.fotos.map((f, i) => (
          <li key={f.url}><img src={f.url.startsWith("/") ? `/_next/image?url=${encodeURIComponent(f.url)}&w=384&q=75` : f.url} alt={`Foto ${i + 1}`} />{i === 0 && <span className="p-portada">Portada</span>}
            <div>{i > 0 && <button type="button" onClick={() => mueve(i, 0)}>Poner de portada</button>}{i > 0 && <button type="button" aria-label="Mover antes" onClick={() => mueve(i, i - 1)}>←</button>}{i < b.fotos.length - 1 && <button type="button" aria-label="Mover después" onClick={() => mueve(i, i + 1)}>→</button>}
              <button type="button" className="p-borrar" onClick={() => setB((x) => ({ ...x, fotos: x.fotos.filter((_, n) => n !== i) }))}>Quitar</button></div></li>))}</ul>
        {!b.fotos.length && <p className="p-nota">Puedes seguir sin fotos y añadirlas luego, pero un coche sin foto apenas recibe visitas.</p>}
      </>}
      {paso === 1 && <div className="p-rejilla">
        {texto("marca", "Marca", undefined, "p-marcas")}<datalist id="p-marcas">{marcas.map((m) => <option key={m} value={m} />)}</datalist>
        {texto("modelo", "Modelo y versión", "Por ejemplo: X3 xDrive 30e")}
        {numero("precio", "Precio (€)", "El precio final. Déjalo vacío si es «a consultar».")}{numero("anio", "Año")}{numero("km", "Kilómetros")}
        {elige("combustible", "Combustible", COMBUSTIBLES)}{elige("cambio", "Cambio", ["Manual", "Automático"])}{elige("tipo", "Tipo de vehículo", TIPOS)}
        <label className="p-campo">Garantía<select value={b.garantiaMeses ?? 0} onChange={(e) => pon("garantiaMeses", Number(e.target.value) || null)}><option value={12}>1 año</option><option value={24}>2 años</option><option value={0}>No indicar</option></select></label>
        <fieldset className="p-campo p-casillas"><legend>¿En qué secciones sale?</legend><small>Siempre sale en «Todos los coches».</small>
          {CATEGORIAS.map(([k, t]) => <label key={k}><input type="checkbox" checked={b.categorias.includes(k)} onChange={(e) => pon("categorias", e.target.checked ? [...b.categorias, k] : b.categorias.filter((x) => x !== k))} />{t}</label>)}</fieldset>
      </div>}
      {paso === 2 && <><p className="p-nota">Todo esto es opcional. Lo que dejes vacío no se enseña en la ficha.</p><div className="p-rejilla">
        {numero("potencia", "Potencia (CV)")}{numero("cilindrada", "Cilindrada (cc)")}{texto("caja", "Caja de cambios", "Por ejemplo: Automática 8 velocidades")}{texto("traccion", "Tracción", "Delantera, trasera o total")}{texto("color", "Color")}{numero("puertas", "Puertas")}{numero("plazas", "Plazas")}
        <label className="p-campo p-casilla"><input type="checkbox" checked={!!b.destacado} onChange={(e) => pon("destacado", e.target.checked)} />Destacarlo en la portada<small>Sale en grande al entrar en la web. Se enseñan dos.</small></label>
      </div></>}
      {paso === 3 && <>
        <dl className="p-resumen">
          <div><dt>Coche</dt><dd>{b.marca} {b.modelo}{b.anio ? `, ${b.anio}` : ""}</dd></div><div><dt>Precio</dt><dd>{euros(b.precio)}</dd></div>
          <div><dt>Datos</dt><dd>{[b.km != null && b.km.toLocaleString("es-ES") + " km", b.combustible, b.cambio, b.tipo].filter(Boolean).join(" · ")}</dd></div>
          <div><dt>Fotos</dt><dd>{b.fotos.length || "Ninguna"}</dd></div>
        </dl>
        <label className="p-campo">¿Cómo sale en la web?<select value={b.estado} onChange={(e) => pon("estado", e.target.value as Estado)}>{ESTADOS.map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select></label>
        {falta && <p className="p-aviso mal">Falta {falta}. Vuelve al paso «Lo básico».</p>}
      </>}

      <div className="p-pie">
        <button type="button" className="boton boton-2" onClick={() => (paso ? setPaso(paso - 1) : cancela())}>{paso ? "Atrás" : "Cancelar"}</button>
        {paso < 3 ? <button type="button" className="boton" onClick={sigue}>Siguiente</button>
          : <button type="button" className="boton" disabled={ocupado || !!falta} onClick={() => guarda(b)}>{ocupado ? "Guardando…" : b.nuevo ? "Publicar en la web" : "Guardar cambios"}</button>}
        {!b.nuevo && paso < 3 && <button type="button" className="boton boton-2" disabled={ocupado || !!falta} onClick={() => guarda(b)}>{ocupado ? "Guardando…" : "Guardar ya"}</button>}
      </div>
    </section>
  );
}
