// @ts-nocheck
// Toda la web pública: las mismas funciones montan la página en el servidor (para Google y para que cargue al instante)
// y la hacen funcionar en el navegador (buscador, filtros, favoritos, galería, efectos de scroll).
const EN_WEB = typeof window !== "undefined";
const doc = EN_WEB ? document : { addEventListener() {} }, win = EN_WEB ? window : { addEventListener() {} };
let COCHES = [], RUTA = "", NEUTRO = false;
export const ganchos = { solicitud: null };
// Fotos a la medida de cada pantalla con el optimizador de imágenes
const foto = (src, w) => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=75`;
const fotos = (src, anchos, sizes) => `src="${foto(src, anchos[anchos.length - 1])}" srcset="${anchos.map((w) => `${foto(src, w)} ${w}w`).join(", ")}" sizes="${sizes}"`;
const T_TARJETA = "(max-width: 40rem) 92vw, (max-width: 62rem) 46vw, 320px", T_TODO = "100vw";
export function prepara(datos) {
  COCHES = datos.coches.map((c) => ({ ...c, proximamente: c.estado === "proximamente", estado: c.estado === "vendido" || c.estado === "reservado" ? c.estado : "", mini: c.fotos[0] ? foto(c.fotos[0], 256) : "" }));
  TIN = datos.tin || 8.99;
  COCHES.forEach((c) => {
    c._t = plano([c.marca, c.modelo, c.tipo, c.combustible, c.cambio, c.color, c.anio, c.categorias.join(" "), c.plazas ? c.plazas + "plazas" : "",
      c.tipo === "SUV" ? "todoterreno 4x4" : "", (c.tipo || "").startsWith("Furgoneta") ? "furgon van" : "", c.cambio === "Automático" ? "automatica" : "", c.proximamente ? "proximamente" : "disponible"].join(" ")).split(/[^a-z0-9]+/);
  });
  OPC.marca = par([...new Set(COCHES.map((c) => c.marca))].sort()); OPC.tipo = par([...new Set(COCHES.map((c) => c.tipo).filter(Boolean))].sort());
  for (const k in _err) delete _err[k];
}
const TEL = "618 300 448", CATS = { premium: "Premium", furgonetas: "Furgonetas", oportunidades: "Oportunidades" };
const miles = (n) => Math.round(n).toLocaleString("es-ES", { useGrouping: "always" });
const euros = (n) => (n == null ? "Consultar" : miles(n) + " €");
const kms = (n) => (n == null ? null : miles(n) + " km");
const anios = (m) => (m === 12 ? "1 año" : m === 24 ? "2 años" : `${m} meses`);
const nombre = (c) => `${c.marca} ${c.modelo}`;
const esc = (s) => String(s).replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
const wa = (t) => `https://wa.me/34618300448?text=${encodeURIComponent(t)}`;
const LEMA = "Cada coche pasa por nuestro taller antes de llegar a tus manos.";
const FAQ = [
  ["¿Qué garantía tienen los coches?", "Todos se entregan con garantía: <b>1 o 2 años</b>, según el coche. En la ficha de cada uno verás la que le corresponde."],
  ["¿Entregáis en otras islas?", "Sí, y <b>sin coste</b>. Te llevamos el coche a cualquier isla de Canarias."],
  ["¿Puedo financiar la compra?", "Sí, <b>hasta en 8 años</b>. Nos ocupamos del papeleo y te preparamos una simulación sin compromiso antes de que decidas nada."],
  ["¿Puedo probar el coche antes de decidir?", "Claro. Ven a verlo y <b>pruébalo sin compromiso</b>: Camino La Piconera, 1, San Miguel de Geneto (La Laguna), de lunes a viernes de 9:00 a 19:00."],
  ["¿Quién revisa los coches?", "Nuestro propio taller, Talleres Juan Cruz, con <b>más de 60 años de oficio</b>. Ningún coche se anuncia sin pasar antes por él."],
  ["¿Aceptáis mi coche actual como parte del pago?", ""],
  ["¿Puedo reservar un coche que todavía no ha llegado?", ""],
  ["¿Qué papeles necesito para comprar o financiar?", ""],
];
const VACIO = { q: "", marca: "", categoria: "", tipo: "", max: "", cuota: "", combustible: "", cambio: "", kmMax: "", anio: "", plazas: "", disp: "", orden: "recientes" };
let F = { ...VACIO };

// Memoria del visitante (favoritos, vistos, vista elegida). Si el navegador no deja guardar, dura lo que la visita.
const mem = {};
const lee = (k, def) => { if (NEUTRO) return def; try { const v = localStorage.getItem("eca-" + k); return v ? JSON.parse(v) : mem[k] ?? def; } catch { return mem[k] ?? def; } };
const guarda = (k, v) => { mem[k] = v; try { localStorage.setItem("eca-" + k, JSON.stringify(v)); } catch {} };
const existe = (l) => l.map((s) => COCHES.find((c) => c.slug === s)).filter(Boolean);
const favs = () => existe(lee("favs", [])), vistos = () => existe(lee("vistos", []));
const esFav = (c) => lee("favs", []).includes(c.slug);

// Cuota orientativa: 20 % de entrada, 96 meses, interés de ejemplo
let TIN = 8.99; const MESES = 96;
const entradaDe = (c) => Math.round((c.precio * 0.2) / 500) * 500;
const cuotaDe = (c) => { if (!c.precio) return null; const i = TIN / 1200, imp = c.precio - entradaDe(c); return Math.round((imp * i) / (1 - Math.pow(1 + i, -MESES))); };

const plano = (s) => String(s ?? "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const slug = (s) => plano(s).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
// Erratas: si una palabra de 5 letras o más no aparece en ningún coche, vale la que se diferencia en una letra
const dist1 = (a, b) => { if (Math.abs(a.length - b.length) > 1) return false; let i = 0, j = 0, e = 0;
  while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; continue; } if (++e > 1) return false; if (a.length > b.length) i++; else if (a.length < b.length) j++; else { i++; j++; } }
  return e + (a.length - i) + (b.length - j) <= 1; };
const casi = (w, t) => dist1(w, t) || (t.length > w.length && dist1(w, t.slice(0, w.length)));
const _err = {};
const errata = (w) => (w in _err ? _err[w] : (_err[w] = w.length >= 5 && /^[a-z]+$/.test(w) && !COCHES.some((c) => c._t.some((t) => t.startsWith(w)))));
function coincide(c, q) {
  const pal = plano(q).replace(/(\d+)\s*plazas?/g, "$1plazas").replace(/(\d)[.\s](\d{3})\b/g, "$1$2").split(/[^a-z0-9]+/).filter((w) => w && !["de", "con", "y", "o", "el", "la", "un", "una", "euros", "hasta", "menos", "barato", "baratos", "barata", "economico", "economicos", "coche", "coches", "busco", "quiero", "para", "en", "que", "los", "las", "mas", "segunda", "mano", "ocasion"].includes(w));
  return pal.every((w) => (/^\d{4,6}$/.test(w) && +w >= 3000 ? (c.precio ?? Infinity) <= +w : c._t.some((t) => t.startsWith(w)) || (errata(w) && c._t.some((t) => casi(w, t)))));
}

const opciones = (lista, sel, primera) =>
  `<option value="">${primera}</option>` + lista.map(([v, t]) => `<option value="${esc(v)}"${String(sel) === String(v) ? " selected" : ""}>${esc(t)}</option>`).join("");
const par = (l) => l.map((x) => [x, x]);
const OPC = {
  marca: [], tipo: [],
  max: [10000, 15000, 20000, 30000, 40000, 50000].map((p) => [p, "Hasta " + euros(p)]),
  cuota: [150, 200, 300, 400, 500].map((p) => [p, `Hasta ${p} € al mes`]),
  combustible: par(["Diésel", "Gasolina", "Híbrido"]),
  cambio: par(["Manual", "Automático"]),
  kmMax: [25000, 50000, 75000, 100000, 150000].map((k) => [k, "Hasta " + miles(k) + " km"]),
  anio: [2018, 2020, 2021, 2022, 2023].map((a) => [a, "Desde " + a]),
  plazas: [["2", "2 o 3 plazas"], ["5", "5 plazas"], ["7", "7 plazas o más"]],
};
const CAMPOS = { marca: "Marca", tipo: "Tipo de vehículo", max: "Precio", cuota: "Cuota mensual", combustible: "Combustible", cambio: "Cambio", kmMax: "Kilómetros", anio: "Año", plazas: "Plazas" };
const ORDENES = [["recientes", "Recientes"], ["barato", "Más baratos"], ["caro", "Más caros"], ["km", "Menos km"], ["nuevo", "Más nuevos"]];
const etiqueta = (k) => (k === "q" ? `«${F.q}»` : k === "disp" ? "Disponibles hoy" : (OPC[k].find(([v]) => String(v) === String(F[k])) || [0, F[k]])[1]);
const activos = () => Object.keys(VACIO).filter((k) => !["orden", "categoria"].includes(k) && F[k]);

// Los filtros viajan en la dirección para poder compartir una búsqueda: #coches--marca-bmw--max-20000
const CLAVE = { q: "q", marca: "marca", tipo: "tipo", max: "max", cuota: "cuota", combustible: "comb", cambio: "cambio", kmMax: "km", anio: "anio", plazas: "plazas", disp: "disp", orden: "orden" };
const hashDe = (f) => { const q = Object.keys(CLAVE).filter((k) => f[k] && !(k === "orden" && f[k] === "recientes")).map((k) => `${CLAVE[k]}=${k === "q" ? encodeURIComponent(f[k]) : slug(f[k])}`).join("&"); return "/" + (f.categoria || "coches") + (q ? "?" + q : ""); };
function leeHash(base, busqueda) {
  const f = { ...VACIO, categoria: CATS[base] ? base : "" };
  new URLSearchParams(busqueda || "").forEach((v, p) => {
    const k = Object.keys(CLAVE).find((x) => CLAVE[x] === p); if (!k || !v) return;
    if (k === "q") f.q = v.slice(0, 80); else if (k === "disp") f.disp = "1";
    else if (k === "orden") f.orden = ORDENES.some(([o]) => o === v) ? v : "recientes";
    else { const o = OPC[k].find(([x]) => slug(x) === v); if (o) f[k] = String(o[0]); }
  });
  return f;
}

const ICO = {
  lupa: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>',
  coche: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 16v-3l2-5.5A2 2 0 0 1 7 6h10a2 2 0 0 1 2 1.5l2 5.5v3M3 13h18M3 16h18v2H3zM7 18v1M17 18v1"/></svg>',
  cora: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.500 15.400 12 20 12 20z"/></svg>',
  tel: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h3l2 5-2.5 1.500a12 12 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3z"/></svg>',
  wa: '<svg class="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>',
  ig: '<svg class="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/></svg>',
  fb: '<svg class="marca" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/></svg>',
  compartir: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M8 7.500 12 3.500l4 4M5 12v7h14v-7"/></svg>',
  filtro: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M7 12h10M10 17h4"/></svg>',
  rejilla: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v7H4zM4 14h16v6H4z"/></svg>',
  lista: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h5v5H4zM4 14h5v5H4zM12 6h8M12 9h5M12 15h8M12 18h5"/></svg>',
};
const botonFav = (c, texto) => `<button class="fav${texto ? " fav-texto" : ""}" data-fav="${c.slug}" aria-pressed="${esFav(c)}" aria-label="Guardar ${esc(nombre(c))} en favoritos">${ICO.cora}${texto ? `<span>${esFav(c) ? "Guardado" : "Guardar"}</span>` : ""}</button>`;
const datosLinea = (c) => `<ul class="tarjeta-datos">${[c.anio, kms(c.km), c.combustible, c.cambio].filter(Boolean).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
const SELLO = { vendido: "Vendido", reservado: "Reservado" };
const sello = (c, fijo) => (c.estado || c.proximamente ? `<span class="sello${fijo ? " sello-fijo" : ""}${c.estado ? " sello-" + c.estado : ""}">${SELLO[c.estado] || "Llega pronto"}</span>` : "");
const tarjeta = (c, vt) => `
  <div class="tarjeta${c.estado === "vendido" ? " vendida" : ""}"${vt ? ` style="view-transition-name:c-${COCHES.indexOf(c)}"` : ""}>
    <a href="/coches/${c.slug}" class="tarjeta-enlace" data-slug="${c.slug}">
      <div class="tarjeta-foto"><img ${c.fotos[0] ? fotos(c.fotos[0], [384, 640, 828], T_TARJETA) : ""} alt="${esc(nombre(c))}" loading="lazy" decoding="async" onload="this.classList.add('ok')">${sello(c)}</div>
      <div class="tarjeta-cuerpo">
        <p class="tarjeta-tipo">${esc(c.tipo)}${c.categorias.includes("premium") ? " <b>Premium</b>" : ""}</p>
        <h3><span>${esc(c.marca)}</span> ${esc(c.modelo)}</h3>
        ${datosLinea(c)}
        <div class="tarjeta-pie"><div><strong class="precio">${euros(c.precio)}</strong>${c.precio ? `<span class="cuota">o desde ${miles(cuotaDe(c))} €/mes</span>` : ""}</div>${c.garantiaMeses ? `<span class="garantia">${anios(c.garantiaMeses)} de garantía</span>` : ""}</div>
      </div>
    </a>
    ${botonFav(c)}
  </div>`;
const mini = (c) => `<a href="/coches/${c.slug}" class="mini"><img src="${c.mini}" alt="" loading="lazy"><span><b>${esc(c.marca)}</b> ${esc(c.modelo)}<small>${[c.anio, kms(c.km)].filter(Boolean).join(", ")}</small></span><strong>${euros(c.precio)}</strong></a>`;
const RAPIDOS = [["Hasta 15.000 €", { max: "15000" }], ["Automáticos", { cambio: "Automático" }], ["SUV", { tipo: "SUV" }], ["Furgonetas", { categoria: "furgonetas" }], ["Premium", { categoria: "premium" }], ["Híbridos", { combustible: "Híbrido" }], ["7 plazas o más", { plazas: "7" }]];
const rapidos = () => `<div class="rapidos" role="group" aria-label="Búsquedas rápidas">${RAPIDOS.map(([t, f]) => `<a href="${hashDe({ ...VACIO, ...f })}">${t}</a>`).join("")}</div>`;

const cabecera = () => `
  <header>
    <div class="rotulo"><div class="ancho rotulo-in"><a href="tel:+34618300448" class="rotulo-tel">${TEL}</a><span>Lunes a viernes, de 9:00 a 19:00</span></div></div>
    <div class="barra"><div class="ancho barra-in">
      <a href="/" class="logo" aria-label="Enrique Cruz Automóviles, inicio"><img src="/logo.jpg" alt="Enrique Cruz Automóviles" width="300" height="118"></a>
      <a href="tel:+34618300448" class="barra-tel">${ICO.tel}${TEL}</a>
      <nav aria-label="Principal">
        <button class="nav-buscar" data-busca>${ICO.lupa}Buscar</button>
        <a href="/coches">Todos los coches</a><a href="/premium">Premium</a><a href="/furgonetas">Furgonetas</a>
        <a href="/favoritos">Favoritos<b class="n-fav" data-nfav></b></a><a href="/#financiacion">Financiación</a><a href="#contacto">Dónde estamos</a>
      </nav>
    </div></div>
  </header>`;
const navMovil = () => `
  <nav class="nav-movil" aria-label="Accesos rápidos">
    <button data-busca>${ICO.lupa}<span>Buscar</span></button>
    <a href="/coches">${ICO.coche}<span>Coches</span></a>
    <a href="/favoritos">${ICO.cora}<span>Favoritos<b class="n-fav" data-nfav></b></span></a>
    <a href="tel:+34618300448">${ICO.tel}<span>Llamar</span></a>
    <a href="${wa("Hola, quiero información sobre vuestros coches.")}" target="_blank" rel="noopener noreferrer" class="nm-wa">${ICO.wa}<span>WhatsApp</span></a>
  </nav>
  <div class="busca" id="busca" role="dialog" aria-modal="true" aria-label="Buscar coche" hidden>
    <div class="busca-caja">
      <form id="busca-form" role="search"><label class="solo-lector" for="busca-q">Buscar coche</label>
        <input id="busca-q" type="search" placeholder="Marca, modelo o tipo" autocomplete="off" enterkeyhint="search">
        <button type="button" class="busca-cerrar" data-busca-cerrar aria-label="Cerrar búsqueda">×</button></form>
      <div id="busca-res"></div>
    </div>
  </div>`;

const pie = () => `
  <footer id="contacto">
    <div class="ancho pie">
      <div>
        <h2>Dónde estamos</h2>
        <p class="pie-dir">Camino La Piconera, 1<br>San Miguel de Geneto<br>38296 San Cristóbal de La Laguna, Tenerife</p>
        <a class="enlace" href="https://www.google.com/maps/search/?api=1&query=Enrique+Cruz+Autom%C3%B3viles+Camino+La+Piconera+1+La+Laguna" target="_blank" rel="noopener noreferrer">Abrir en Google Maps</a>
        <div class="redes">
          <a class="red red-wa" href="${wa("Hola, quiero información sobre vuestros coches.")}" target="_blank" rel="noopener noreferrer">${ICO.wa}WhatsApp</a>
          <a class="red red-ig" href="https://www.instagram.com/enriquecruzautomoviles/" target="_blank" rel="noopener noreferrer">${ICO.ig}Instagram</a>
          <a class="red red-fb" href="https://www.facebook.com/Enrique-Cruz-Autom%C3%B3viles-162491974130834/" target="_blank" rel="noopener noreferrer">${ICO.fb}Facebook</a>
        </div>
      </div>
      <dl class="pie-datos">
        <div><dt>Horario</dt><dd>Lunes a viernes, de 9:00 a 19:00</dd></div>
        <div><dt>Teléfono</dt><dd><a href="tel:+34618300448">${TEL}</a></dd></div>
        <div><dt>WhatsApp</dt><dd><a href="${wa("Hola, quiero información sobre vuestros coches.")}" target="_blank" rel="noopener noreferrer">Escribir al ${TEL}</a></dd></div>
        <div><dt>Correo</dt><dd><a href="mailto:enriquecruzautomoviles@gmail.com">enriquecruzautomoviles@gmail.com</a></dd></div>
      </dl>
    </div>
    <nav class="ancho pie-nav" aria-label="Secciones"><a href="/coches">Todos los coches</a><a href="/premium">Premium</a><a href="/furgonetas">Furgonetas</a><a href="/oportunidades">Oportunidades</a><a href="/favoritos">Favoritos</a><a href="/#financiacion">Financiación</a></nav>
    <div class="ancho pie-legal"><span>© ${new Date().getFullYear()} Enrique Cruz Automóviles</span><span class="pie-legales"><a href="/aviso-legal">Aviso legal</a><a href="/privacidad">Privacidad</a><a href="/cookies">Cookies</a></span></div>
  </footer>`;

function inicio() {
  const libres = COCHES.filter((c) => !c.proximamente && !c.estado && c.fotos.length);
  const destacados = [...libres.filter((c) => c.destacado), ...libres.filter((c) => !c.destacado).sort((a, b) => (b.precio ?? 0) - (a.precio ?? 0))].slice(0, 2);
  const paradas = [["Más de <mark>60 años</mark> de taller propio. Sabemos lo que vendemos.", "clase-g"], ["Te lo llevamos a tu isla. <mark>Gratis</mark>", "xc90"]]
    .map(([f], i) => [f, destacados[i]]).filter(([, c]) => c);
  const recientes = COCHES.filter((c) => !c.proximamente && !c.estado && !c.categorias.includes("premium")).slice(0, 4);
  const premium = COCHES.filter((c) => c.categorias.includes("premium") && !c.proximamente && !c.estado);
  const fotoDe = { furgonetas: "opel-vivaro", oportunidades: "seat-arona" };
  const puertas = Object.keys(fotoDe).filter((k) => COCHES.some((c) => c.categorias.includes(k) && c.fotos.length)).map((k) => {
    const l = COCHES.filter((c) => c.categorias.includes(k) && c.fotos.length);
    return { k, n: l.length, desde: Math.min(...l.map((c) => c.precio ?? Infinity)), foto: (l.find((c) => c.slug.includes(fotoDe[k])) || l[0]).fotos[0] };
  });
  return `
  <section class="portada2"><div class="ancho p2">
    <div>
      <h1>Tu próximo coche, revisado y <mark>con garantía</mark></h1>
      <ul class="ventajas"><li><b>Hasta 2 años de garantía</b> en todos los coches</li><li><b>Entrega gratis</b> en cualquier isla</li><li><b>Financiación</b> hasta en 8 años</li></ul>
    </div>
    <div>
      <button class="buscador-falso" data-busca>${ICO.lupa}<span>Marca, modelo o tipo</span><b>Buscar</b></button>
      ${rapidos()}
    </div>
  </div></section>
  <section class="viaje" id="viaje" style="--n:${paradas.length}">
    <div class="viaje-escena">
      ${paradas.map(([, c], i) => `<div class="v-capa"${i ? "" : ' style="opacity:1"'}><img ${fotos(c.fotos[0], [828, 1200, 1920], T_TODO)} alt="${esc(nombre(c))}"${i ? ' loading="lazy"' : ' fetchpriority="high" style="object-position:38% 50%"'}></div>`).join("")}
      <div class="v-banda">${paradas.map(([frase, c], i) => `
      <div class="v-parada" data-i="${i}">
        <p class="v-frase">${frase}</p>
        <a href="/coches/${c.slug}" class="cartel" data-slug="${c.slug}"><span class="cartel-nombre">${esc(nombre(c))}</span><span class="cartel-datos">${c.anio}, ${kms(c.km)}</span><strong>${euros(c.precio)}</strong></a>
      </div>`).join("")}</div>
    </div>
  </section>
  <div id="hueco-vistos"></div>
  <section class="ancho bloque">
    <div class="bloque-cab"><h2>Acaban de llegar</h2><a href="/coches" class="enlace">Ver los ${COCHES.length} coches</a></div>
    <div class="rejilla revela">${recientes.map((c) => tarjeta(c)).join("")}</div>
  </section>
  <section class="ancho bloque">
    <h2>¿Para trabajar o para el día a día?</h2>
    <div class="puertas revela">${puertas.map((p) => `
      <a href="/${p.k}" class="puerta"><img ${fotos(p.foto, [640, 828, 1200], "(max-width: 40rem) 92vw, 46vw")} alt="" loading="lazy">
        <span class="puerta-texto"><strong>${CATS[p.k]}</strong><span>${p.k === "furgonetas" ? "De carga y de pasajeros" : "Los mejores precios de la casa"}. <b>${p.n} desde ${euros(p.desde)}</b></span></span></a>`).join("")}
    </div>
  </section>
  <section class="premium desfile" id="desfile"><div class="desfile-escena">
    <div class="ancho bloque-cab">
      <div><h2>Gama Premium</h2><p>Audi, BMW, Mercedes-Benz, Volvo y MINI. Revisados uno a uno y con hasta 2 años de garantía.</p></div>
      <div class="desfile-barra" aria-hidden="true"><i id="desfile-i"></i></div>
    </div>
    <div class="carrusel" id="carrusel" tabindex="0" aria-label="Coches Premium">
      ${premium.slice(0, 8).map((c) => tarjeta(c)).join("")}
    </div>
    <div class="ancho"><a href="/premium" class="enlace">Ver los ${premium.length + COCHES.filter((c) => c.categorias.includes("premium") && c.proximamente).length} Premium</a></div>
  </div></section>
  <section class="confianza" id="confianza"><div class="confianza-escena"><div class="ancho">
    <p class="lema" id="lema" aria-label="${LEMA}">${LEMA.split(" ").map((w) => `<span aria-hidden="true"${/nuestro|taller/.test(w) ? ' class="clave"' : ""}>${w}</span>`).join(" ")}</p>
    <ul class="pasos">
      <li><strong>Lo revisa nuestro taller</strong>Talleres Juan Cruz, más de 60 años de oficio. Ningún coche se anuncia sin pasar por él.</li>
      <li><strong>Sale con 1 o 2 años de garantía</strong>Incluida en el precio. En cada ficha verás la que lleva ese coche.</li>
      <li><strong>Te lo llevamos gratis</strong>A cualquier isla de Canarias, sin que pagues el transporte.</li>
      <li><strong>Lo que ves es lo que te llevas</strong>Las fotos y los kilómetros son los del coche anunciado.</li>
    </ul>
  </div></div></section>
  <section class="ancho bloque faq">
    <h2 class="revela">Preguntas frecuentes</h2>
    <div class="faq-lista">${FAQ.map(([q, a]) => `
      <details class="revela"><summary>${q}</summary><div class="faq-r"><p>${a || '<span class="pendiente">Respuesta pendiente de confirmar con el concesionario.</span>'}</p></div></details>`).join("")}
    </div>
  </section>
  <section class="ancho bloque financia revela" id="financiacion">
    <div><h2>Págalo a tu ritmo, hasta en 8 años</h2><p>Dinos qué coche te gusta y te decimos <b>cuánto pagarías al mes</b>. Del papeleo nos ocupamos nosotros, y preguntar <b>no te compromete a nada</b>.</p></div>
    <div class="financia-acciones">
      <a class="boton boton-wa" href="${wa("Hola, quiero una simulación de financiación.")}" target="_blank" rel="noopener noreferrer">${ICO.wa}Pedir mi cuota por WhatsApp</a>
      <a class="boton boton-2" href="/coches">Ver los coches</a>
    </div>
  </section>
  <section class="cierre" id="cierre"><div class="cierre-escena">
    <div class="cierre-foto"><img ${fotos("/concesionario.jpg", [828, 1200, 1920], T_TODO)} alt="Entrada del concesionario Enrique Cruz Automóviles" loading="lazy"></div>
    <div class="cierre-banda"><div class="ancho cierre-in">
      <div><h2>Ven, míralo y pruébalo</h2><p><b>Camino La Piconera, 1.</b> San Miguel de Geneto, La Laguna. De lunes a viernes, de 9:00 a 19:00. <b>Probarlo no te compromete a nada.</b></p></div>
      <div class="financia-acciones">
        <a class="boton" href="https://www.google.com/maps/search/?api=1&query=Enrique+Cruz+Autom%C3%B3viles+Camino+La+Piconera+1+La+Laguna" target="_blank" rel="noopener noreferrer">Cómo llegar</a>
        <a class="boton boton-2" href="tel:+34618300448">Llamar al ${TEL}</a>
      </div>
    </div></div>
  </div></section>`;
}

const PRUEBAS = {
  q: (c) => coincide(c, F.q), marca: (c) => c.marca === F.marca, categoria: (c) => c.categorias.includes(F.categoria), tipo: (c) => c.tipo === F.tipo,
  max: (c) => (c.precio ?? Infinity) <= +F.max, cuota: (c) => (cuotaDe(c) ?? Infinity) <= +F.cuota, combustible: (c) => (c.combustible || "").startsWith(F.combustible),
  cambio: (c) => c.cambio === F.cambio, kmMax: (c) => (c.km ?? Infinity) <= +F.kmMax, anio: (c) => (c.anio ?? 0) >= +F.anio,
  plazas: (c) => (F.plazas === "2" ? c.plazas <= 3 : F.plazas === "5" ? c.plazas === 5 : c.plazas >= 7) && c.plazas != null, disp: (c) => !c.proximamente && !c.estado,
};
const POR = {
  recientes: (a, b) => (a.estado === "vendido") - (b.estado === "vendido") || a.proximamente - b.proximamente || b.fecha.localeCompare(a.fecha), barato: (a, b) => (a.precio ?? Infinity) - (b.precio ?? Infinity),
  caro: (a, b) => (b.precio ?? 0) - (a.precio ?? 0), km: (a, b) => (a.km ?? Infinity) - (b.km ?? Infinity), nuevo: (a, b) => (b.anio ?? 0) - (a.anio ?? 0),
};
function filtrados() {
  const ks = Object.keys(PRUEBAS).filter((k) => F[k]);
  return COCHES.filter((c) => ks.every((k) => PRUEBAS[k](c))).sort(POR[F.orden]);
}
// Si nada cumple todo, los que cumplen más condiciones
const nuevos = () => COCHES.filter((c) => !c.proximamente && !c.estado).slice(0, 4);
function parecidosA() {
  const ks = Object.keys(PRUEBAS).filter((k) => F[k]);
  return COCHES.map((c) => [ks.filter((k) => PRUEBAS[k](c)).length, c]).filter(([n]) => n).sort((a, b) => b[0] - a[0] || POR.recientes(a[1], b[1])).slice(0, 4).map(([, c]) => c);
}
const vistaLista = () => !NEUTRO && lee("vista", innerWidth < 640 ? "lista" : "rejilla") === "lista";
function resHTML() {
  const l = filtrados(), act = activos(), n = l.length === 1 ? "1 coche" : `${l.length} coches`;
  const rej = (cs, vt) => `<div class="rejilla${vistaLista() ? " lista" : ""}">${cs.map((c) => tarjeta(c, vt)).join("")}</div>`;
  const cerca = l.length ? [] : parecidosA(), par = l.length || cerca.length ? cerca : nuevos();
  const soloQ = F.q && act.length === 1;
  return { n, verN: l.length ? `Ver ${n}` : "Ningún coche: cambia algún filtro", nFiltros: act.length ? ` (${act.length})` : "",
    chips: act.map((k) => `<button data-fuera="${k}" aria-label="Quitar filtro ${esc(etiqueta(k))}">${esc(etiqueta(k))}<i aria-hidden="true">×</i></button>`).join("") + (act.length > 1 ? `<button class="quitar" data-quitar>Quitar todos</button>` : ""),
    lista: l.length ? rej(l, true)
    : `<div class="vacio">${soloQ
        ? `<p><b>Ahora mismo no tenemos «${esc(F.q)}».</b> Entran coches cada semana: dinos qué buscas y te avisamos cuando llegue.</p>
           <div class="vacio-botones"><a class="boton boton-wa" target="_blank" rel="noopener noreferrer" href="${wa(`Hola, busco «${F.q}» y no lo veo en vuestra web. ¿Me avisáis si os entra uno?`)}">${ICO.wa}Avisadme si entra</a><button class="boton boton-2" data-quitar>Ver todos los coches</button></div>`
        : `<p><b>Ningún coche cumple todo a la vez.</b> Quita alguna condición${cerca.length ? " o mira los que más se acercan" : ""}.</p><button class="boton" data-quitar>Quitar filtros</button>`}</div>
       ${par.length ? `<h2 class="cerca">${cerca.length ? "Los que más se acercan" : "Acaban de llegar"}</h2>${rej(par)}` : ""}` };
}
function resultado(animar) {
  if (animar && document.startViewTransition && !SIN_MOV.matches) return document.startViewTransition(() => resultado(false));
  const x = resHTML();
  document.getElementById("cuenta").textContent = x.n;
  document.getElementById("ver-n").textContent = x.verN;
  document.getElementById("n-filtros").textContent = x.nFiltros;
  document.getElementById("chips").innerHTML = x.chips;
  document.querySelectorAll(".pestanas a").forEach((a) => (a.href = hashDe({ ...F, categoria: a.dataset.cat })));
  document.querySelectorAll("[data-vista]").forEach((b) => b.setAttribute("aria-pressed", (b.dataset.vista === "lista") === vistaLista()));
  document.getElementById("lista").innerHTML = x.lista;
  try { history.replaceState(history.state, "", hashDe(F)); } catch {}
}
// Antes de pintar: en móvil el listado sale compacto salvo que el visitante haya elegido otra vista
const VISTA_YA = `<script>(function(){var v=null;try{v=JSON.parse(localStorage.getItem("eca-vista"))}catch(e){}if(v==="lista"||(v==null&&innerWidth<640)){var r=document.querySelector("#lista .rejilla");if(r){r.classList.add("lista");r.querySelectorAll("img").forEach(function(i){i.sizes="140px"})}}})()</script>`;
function catalogo() {
  const x = resHTML();
  const pest = (k, t) => `<a href="${hashDe({ ...F, categoria: k })}" data-cat="${k}"${F.categoria === k ? ' aria-current="page"' : ""}>${t}</a>`;
  return `
  <div class="ancho catalogo">
    <div class="catalogo-cab">
      <h1>${F.categoria ? CATS[F.categoria] : "Todos los coches"}</h1>
      <div class="pestanas" role="navigation" aria-label="Categoría">${pest("", "Todos")}${Object.entries(CATS).map(([k, v]) => pest(k, v)).join("")}</div>
    </div>
    <div class="catalogo-cuerpo">
      <div class="velo-filtros" data-cierra-filtros></div>
      <aside class="filtros" aria-label="Filtros" id="filtros">
        <div class="filtros-cab"><h2>Filtros</h2><button data-cierra-filtros aria-label="Cerrar filtros">×</button></div>
        <label>Buscar<input type="search" name="q" value="${esc(F.q)}" placeholder="Marca, modelo…" autocomplete="off"></label>
        ${Object.keys(CAMPOS).map((k) => `<label>${CAMPOS[k]}<select name="${k}">${opciones(OPC[k], F[k], k === "marca" ? "Todas" : "Cualquiera")}</select></label>`).join("")}
        <label class="casilla"><input type="checkbox" name="disp"${F.disp ? " checked" : ""}>Solo los que puedo ver hoy</label>
        <div class="filtros-pie"><button class="boton ancho-total" id="ver-n" data-cierra-filtros>${x.verN}</button></div>
      </aside>
      <div>
        <div class="resultado-cab">
          <button class="boton boton-2 abre-filtros" data-abre-filtros>${ICO.filtro}Filtrar<span id="n-filtros">${x.nFiltros}</span></button>
          <p id="cuenta" aria-live="polite">${x.n}</p>
          <label class="orden"><span>Ordenar por</span><select name="orden" id="orden">${ORDENES.map(([v, t]) => `<option value="${v}"${F.orden === v ? " selected" : ""}>${t}</option>`).join("")}</select></label>
          <div class="vistas" role="group" aria-label="Vista"><button data-vista="rejilla" aria-label="Fotos grandes">${ICO.rejilla}</button><button data-vista="lista" aria-label="Lista compacta">${ICO.lista}</button></div>
        </div>
        <div class="chips" id="chips">${x.chips}</div>
        <h2 class="solo-lector">Resultados</h2>
        <div id="lista">${x.lista}</div>${VISTA_YA}
        <p class="nota">Cuotas orientativas con un ${String(TIN).replace(".", ",")} % de interés de ejemplo, 20 % de entrada y ${MESES} meses. La cuota real la confirma la financiera.</p>
      </div>
    </div>
  </div>`;
}
function favoritos() {
  if (NEUTRO) return `<div class="ancho catalogo" id="favoritos"><div class="catalogo-cab"><h1>Tus favoritos</h1></div></div>`;
  const l = favs(), cmp = l.slice(0, 4);
  const filas = [["Precio", (c) => euros(c.precio)], ["Cuota orientativa", (c) => (c.precio ? `${miles(cuotaDe(c))} € al mes` : "")], ["Año", (c) => c.anio], ["Kilómetros", (c) => kms(c.km)], ["Combustible", (c) => c.combustible],
    ["Cambio", (c) => c.cambio], ["Potencia", (c) => c.potencia && `${c.potencia} CV`], ["Tipo", (c) => c.tipo], ["Plazas", (c) => c.plazas], ["Garantía", (c) => c.garantiaMeses && anios(c.garantiaMeses)]];
  return `
  <div class="ancho catalogo" id="favoritos">
    <div class="catalogo-cab"><h1>Tus favoritos</h1></div>
    ${l.length ? `<div class="rejilla">${l.map((c) => tarjeta(c)).join("")}</div>` : `<div class="vacio"><p>Todavía no has guardado ningún coche. Toca el corazón de un coche para tenerlo aquí y compararlo con otros.</p><a class="boton" href="/coches">Ver todos los coches</a></div>`}
    ${cmp.length > 1 ? `
    <section class="bloque"><h2>Compáralos dato a dato</h2>
      <div class="compara" tabindex="0" role="region" aria-label="Comparación de favoritos"><table>
        <thead><tr><th></th>${cmp.map((c) => `<th><a href="/coches/${c.slug}"><img src="${c.mini}" alt="" loading="lazy"><b>${esc(c.marca)}</b> ${esc(c.modelo)}</a></th>`).join("")}</tr></thead>
        <tbody>${filas.map(([t, f]) => `<tr><th>${t}</th>${cmp.map((c) => `<td>${esc(f(c) || "Sin dato")}</td>`).join("")}</tr>`).join("")}</tbody>
      </table></div>
      ${l.length > 4 ? '<p class="nota">Se comparan los cuatro primeros. Quita alguno de favoritos para ver otros.</p>' : ""}
    </section>` : l.length === 1 ? '<p class="nota">Guarda otro coche y aquí verás los dos comparados dato a dato.</p>' : ""}
  </div>`;
}

function ficha(c) {
  const cat = c.categorias[0];
  const datos = [["Año", c.anio], ["Kilómetros", kms(c.km)], ["Combustible", c.combustible], ["Cambio", c.cambio],
    ["Potencia", c.potencia && `${c.potencia} CV`], ["Cilindrada", c.cilindrada && `${miles(c.cilindrada)} cc`], ["Caja de cambios", c.caja],
    ["Tracción", c.traccion], ["Color", c.color], ["Puertas", c.puertas], ["Plazas", c.plazas], ["Garantía", c.garantiaMeses && anios(c.garantiaMeses)]].filter(([, v]) => v);
  const lejos = (x) => Math.abs((x.precio ?? 0) - (c.precio ?? 0)) + (x.tipo === c.tipo ? 0 : 8000) + (x.categorias.includes(cat) ? 0 : 4000);
  const parecidos = COCHES.filter((x) => x.slug !== c.slug).sort((a, b) => lejos(a) - lejos(b)).slice(0, 4);
  const n = c.fotos.length;
  const waCoche = wa(c.estado === "vendido" ? `Hola, he visto en vuestra web el ${nombre(c)}, que ya está vendido. ¿Me avisáis si os entra uno parecido?` : c.estado === "reservado" ? `Hola, he visto en vuestra web el ${nombre(c)}, que está reservado. Avisadme si se libera, por favor.` : c.proximamente ? `Hola, he visto en vuestra web que va a llegar un ${nombre(c)}${c.anio ? ` de ${c.anio}` : ""}. Avisadme cuando esté, por favor.` : `Hola, he visto el ${nombre(c)}${c.anio ? ` de ${c.anio}` : ""} en vuestra web y quiero más información.`);
  const pedir = c.estado === "vendido" ? "Buscadme uno parecido" : c.estado === "reservado" ? "Avísame si se libera" : c.proximamente ? "Avísame cuando llegue" : "Preguntar por WhatsApp";
  const avisoEstado = c.estado === "vendido" ? "<b>Este coche ya está vendido.</b> Dinos qué buscas y te avisamos cuando entre uno parecido." : c.estado === "reservado" ? "<b>Otro cliente lo tiene reservado.</b> Si se libera, te avisamos el primero." : "";
  const claves = [["Año", c.anio], ["Kilómetros", kms(c.km)], ["Combustible", c.combustible], ["Cambio", c.cambio]].filter(([, v]) => v);
  // seis fotos repartidas por toda la galería, para que el recorrido pase también por el interior
  const giro = n >= 6 ? [...Array(6)].map((_, i) => c.fotos[Math.round((i * (n - 1)) / 5)]) : [];
  const vuelta = giro.length ? `
  <section class="vuelta" id="vuelta" style="--n:${giro.length}">
    <div class="vuelta-escena">
      ${giro.map((f, i) => `<div class="v-capa"${i ? "" : ' style="opacity:1"'}><img ${fotos(f, [828, 1200, 1920], T_TODO)} alt="${esc(nombre(c))}, foto ${i + 1}" loading="lazy"></div>`).join("")}
      <div class="v-velo"></div>
      <div class="vuelta-texto">
        <p class="vuelta-nombre"><b>${esc(c.marca)}</b> ${esc(c.modelo)}</p>
        <strong>${euros(c.precio)}</strong>
        <a class="boton boton-wa" target="_blank" rel="noopener noreferrer" href="${waCoche}">${ICO.wa}${pedir}</a>
      </div>
      <p class="vuelta-rotulo"><b>Míralo de cerca</b><span id="vuelta-n">1 de ${giro.length}</span></p>
      <div class="vuelta-barra" aria-hidden="true"><i id="vuelta-i"></i></div>
      <div class="v-pista" aria-hidden="true">Sigue bajando para rodearlo<i></i></div>
    </div>
  </section>` : "";
  return `
  <div class="ancho ficha">
    <nav class="migas" aria-label="Estás en"><a href="/coches">Todos los coches</a>${cat ? `<a href="/${cat}">${CATS[cat]}</a>` : ""}<span aria-current="page">${esc(nombre(c))}</span></nav>
    <div class="ficha-cuerpo">
      <div class="ficha-izq">
        <div class="galeria" id="galeria" tabindex="0" aria-label="Fotos del vehículo">
          <div class="galeria-principal">
            <div class="galeria-pista" id="pista">${c.fotos.map((f, i) => `<img ${fotos(f, [640, 828, 1200], "(max-width: 62rem) 100vw, 60vw")} alt="${esc(nombre(c))}, foto ${i + 1} de ${n}"${i ? ' loading="lazy"' : ' fetchpriority="high"'}>`).join("")}</div>
            ${n > 1 ? `<button class="flecha flecha-izq" data-ir="-1" aria-label="Foto anterior">‹</button><button class="flecha flecha-der" data-ir="1" aria-label="Foto siguiente">›</button><span class="contador" id="contador">1 de ${n}</span>` : ""}
          </div>
          ${n > 1 ? `<div class="miniaturas">${c.fotos.map((f, i) => `<button data-foto="${i}" aria-label="Ver foto ${i + 1}" aria-pressed="${i === 0}"><img src="${foto(f, 256)}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
        </div>
        <section class="revela">
          <h2>Ficha técnica</h2>
          <dl class="tabla">${datos.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
          <p class="nota">Las fotos y los kilómetros son los de este coche, no los de uno parecido.</p>
        </section>
        ${c.precio ? `
        <section class="calc revela" id="calc" data-precio="${c.precio}" data-nombre="${esc(nombre(c))}">
          <h2>¿Cuánto pagarías al mes?</h2>
          <div class="calc-cuerpo">
            <div class="calc-campos">
              <label>Lo que das de entrada: <b id="c-entrada-t"></b><input type="range" id="c-entrada" min="0" max="${Math.floor((c.precio * 0.8) / 500) * 500}" step="500" value="${entradaDe(c)}"></label>
              <label>En cuánto tiempo lo pagas<select id="c-meses">${[24, 36, 48, 60, 72, 84, 96].map((m) => `<option value="${m}"${m === MESES ? " selected" : ""}>${m} meses (${m / 12} años)</option>`).join("")}</select></label>
              <input type="hidden" id="c-tin" value="${TIN}">
            </div>
            <div class="calc-resultado"><span>Te quedaría en unos</span><strong id="c-cuota" aria-live="polite"></strong><span id="c-detalle"></span>
              <a class="boton boton-wa" id="c-wa" target="_blank" rel="noopener noreferrer" href="${waCoche}">${ICO.wa}Pedir esta cuota</a></div>
          </div>
          <p class="nota">Es una cuenta orientativa, hecha con un ${String(TIN).replace(".", ",")} % de interés de ejemplo. La cuota real te la confirmamos nosotros, sin compromiso.</p>
        </section>` : ""}
      </div>
      <aside class="ficha-der">
        ${sello(c, true)}
        <p class="tarjeta-tipo">${esc(c.tipo)}${c.categorias.includes("premium") ? " <b>Premium</b>" : ""}</p>
        <h1><span>${esc(c.marca)}</span> ${esc(c.modelo)}</h1>
        <dl class="claves">${claves.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
        <div class="cartel cartel-ficha"><span class="cartel-nombre">Precio final, al contado o financiado</span><strong>${euros(c.precio)}</strong>${c.precio ? `<a href="#calc" data-baja="calc" class="cuota">o desde <b>${miles(cuotaDe(c))} €/mes</b>. Haz tu cuenta</a>` : ""}</div>
        ${avisoEstado ? `<p class="aviso-estado">${avisoEstado}</p>` : ""}
        <a class="boton boton-wa ancho-total" id="wa-ficha" target="_blank" rel="noopener noreferrer" href="${waCoche}">${ICO.wa}${pedir}</a>
        <a class="boton boton-2 ancho-total" href="tel:+34618300448">Llamar al ${TEL}</a>
        <p class="horario-nota">Te atendemos de lunes a viernes, de 9:00 a 19:00.</p>
        <div class="acciones-sec">${botonFav(c, true)}<button class="fav fav-texto" data-compartir="${esc(nombre(c))}">${ICO.compartir}<span>Enviar a alguien</span></button></div>
        <ul class="ventajas">${c.garantiaMeses ? `<li><b>${anios(c.garantiaMeses)} de garantía</b> incluida en el precio</li>` : ""}<li><b>Revisado en nuestro taller</b> antes de ponerlo a la venta</li><li><b>Entrega gratis</b> en cualquier isla</li><li><b>Pruébalo antes de decidir</b>, sin compromiso</li></ul>
        <details class="interes-caja"><summary>¿Prefieres que te llamemos nosotros?</summary>
          <form class="interes" id="interes" data-coche="${esc(nombre(c))}" data-slug="${c.slug}">
            <label>Nombre<input name="nombre" required autocomplete="name"></label>
            <label>Teléfono<input name="telefono" type="tel" required autocomplete="tel"></label>
            <button class="boton boton-2 ancho-total">Quiero que me llamen</button>
          </form>
        </details>
      </aside>
    </div>
  </div>
  ${vuelta}
  ${parecidos.length ? `<section class="ancho bloque"><div class="bloque-cab"><h2>También te pueden encajar</h2><a class="enlace" href="${hashDe({ ...VACIO, tipo: c.tipo })}">Ver todos los de tipo ${esc(c.tipo)}</a></div><div class="rejilla revela">${parecidos.map((x) => tarjeta(x)).join("")}</div></section>` : ""}
  <div class="barra-movil" id="barra-movil"><div><span>${esc(nombre(c))}</span><strong>${euros(c.precio)}</strong></div><a class="boton boton-wa" target="_blank" rel="noopener noreferrer" href="${waCoche}">${ICO.wa}WhatsApp</a></div>
  <div class="visor" id="visor" role="dialog" aria-modal="true" aria-label="Fotos de ${esc(nombre(c))}" hidden>
    <div class="visor-pista" id="visor-pista">${c.fotos.map((f, i) => `<div><img title="Toca para ampliar" data-src="${foto(f, 1920)}" alt="${esc(nombre(c))}, foto ${i + 1} de ${n}"></div>`).join("")}</div>
    <button class="visor-cerrar" data-cerrar aria-label="Cerrar fotos">×</button>
    ${n > 1 ? `<button class="flecha flecha-izq" data-visor="-1" aria-label="Foto anterior">‹</button><button class="flecha flecha-der" data-visor="1" aria-label="Foto siguiente">›</button>` : ""}
    <span class="contador" id="visor-contador"></span><span class="visor-pista-txt" aria-hidden="true">Toca la foto para ampliarla</span>
  </div>`;
}

function calcula() {
  const el = document.getElementById("calc"); if (!el) return;
  const precio = +el.dataset.precio, entrada = +document.getElementById("c-entrada").value;
  const meses = +document.getElementById("c-meses").value, tin = +document.getElementById("c-tin").value || 0;
  const imp = precio - entrada, i = tin / 100 / 12;
  const cuota = i === 0 ? imp / meses : (imp * i) / (1 - Math.pow(1 + i, -meses));
  document.getElementById("c-entrada-t").textContent = euros(entrada);
  cuenta(document.getElementById("c-cuota"), cuota);
  document.getElementById("c-detalle").textContent = `Dando ${euros(entrada)} de entrada y pagando el resto en ${meses / 12} años`;
  document.getElementById("c-wa").href = wa(`Hola, me interesa el ${el.dataset.nombre}. En vuestra web me sale una cuota de unos ${miles(cuota)} € al mes, con ${euros(entrada)} de entrada y a ${meses / 12} años. ¿Me la podéis confirmar?`);
}
function fotoActual() { const p = document.getElementById("pista"); return p ? Math.round(p.scrollLeft / p.clientWidth) : 0; }
function irFoto(i) {
  const p = document.getElementById("pista"); if (!p) return;
  const n = p.children.length; i = (i + n) % n;
  p.scrollTo({ left: i * p.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}
function marcaFoto() {
  const i = fotoActual(), c = document.getElementById("contador"), p = document.getElementById("pista");
  if (c) c.textContent = `${i + 1} de ${p.children.length}`;
  document.querySelectorAll("[data-foto]").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.foto === i));
}

const SIN_MOV = EN_WEB ? matchMedia("(prefers-reduced-motion: reduce)") : { matches: true };
let heroT = null, obs = null, cuentaAnim = null;
function cuenta(el, hasta) {
  const desde = +el.dataset.v || hasta; el.dataset.v = hasta;
  cancelAnimationFrame(cuentaAnim);
  if (SIN_MOV.matches || desde === hasta) { el.textContent = `${miles(hasta)} € al mes`; return; }
  const t0 = performance.now();
  const paso = (t) => { const k = Math.min(1, (t - t0) / 350), e = 1 - Math.pow(1 - k, 3);
    el.textContent = `${miles(desde + (hasta - desde) * e)} € al mes`; if (k < 1) cuentaAnim = requestAnimationFrame(paso); };
  cuentaAnim = requestAnimationFrame(paso);
}
function heroIr(i) {
  const s = [...document.querySelectorAll(".hero-slide")]; if (!s.length) return;
  i = (i + s.length) % s.length;
  s.forEach((x, n) => { x.classList.toggle("activo", n === i); x.tabIndex = n === i ? 0 : -1; });
  document.querySelectorAll("[data-hero]").forEach((b, n) => b.setAttribute("aria-pressed", n === i));
}
function heroAuto() {
  clearInterval(heroT);
  const h = document.getElementById("hero"); if (!h || SIN_MOV.matches) return;
  heroT = setInterval(() => {
    if (h.matches(":hover, :focus-within") || document.hidden) return;
    heroIr([...h.querySelectorAll(".hero-slide")].findIndex((x) => x.classList.contains("activo")) + 1);
  }, 5000);
}
let obsRev = null;
function revelar() {
  if (obsRev) obsRev.disconnect();
  const els = document.querySelectorAll(".revela");
  if (SIN_MOV.matches || !("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("visto"));
  obsRev = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visto"); obsRev.unobserve(e.target); } }), { rootMargin: "0px 0px -12% 0px" });
  els.forEach((e) => obsRev.observe(e));
}
const lim = (x) => Math.max(0, Math.min(1, x)), suave = (x) => { x = lim(x); return x * x * (3 - 2 * x); };
function avance(el) { const r = el.getBoundingClientRect(), total = r.height - innerHeight; return total > 0 ? lim(-r.top / total) : 0; }
// Capas apiladas que se relevan con el scroll: la activa hace zoom y la siguiente entra fundiéndose
function capas(el, pos, zoom) {
  const cs = el.querySelectorAll(".v-capa"), i = Math.min(cs.length - 1, Math.floor(pos)), t = pos - i;
  cs.forEach((c, n) => {
    const o = n === i ? 1 : n === i + 1 ? suave((t - 0.72) / 0.28) : 0;
    c.style.opacity = o; c.style.visibility = o ? "visible" : "hidden";
    c.style.zIndex = n === i + 1 ? 2 : 1;
    c.firstElementChild.style.transform = `scale(${1 + (n === i ? zoom * t : 0)})`;
  });
  el.querySelectorAll(".v-rail i").forEach((x, n) => x.classList.toggle("on", n <= i));
  return [i, t];
}
// El avance del scroll se sigue con un poco de inercia para que nada vaya a saltos
let S = {}, bucle = false;
function sigue(k, v) {
  if (SIN_MOV.matches || S[k] == null) return (S[k] = v);
  S[k] += (v - S[k]) * 0.16;
  if (Math.abs(v - S[k]) < 0.0004) S[k] = v; else if (!bucle) { bucle = true; requestAnimationFrame(() => { bucle = false; alScroll(); }); }
  return S[k];
}
function cierre() {
  const el = document.getElementById("cierre"); if (!el || SIN_MOV.matches) return;
  const p = sigue("cierre", avance(el)), e = suave(p / 0.85), f = el.querySelector(".cierre-foto"), m = Math.max(20, (innerWidth - 1248) / 2) * (1 - e);
  f.style.clipPath = `inset(${24 * (1 - e)}px ${m}px 0 ${m}px round ${4 * (1 - e)}px)`;
  f.firstElementChild.style.transform = `scale(${1.2 - 0.2 * e})`;
}
function viaje() {
  const el = document.getElementById("viaje"); if (!el || SIN_MOV.matches) return;
  const n = el.querySelectorAll(".v-capa").length, pos = sigue("viaje", avance(el)) * n * 0.9999, [i, t] = capas(el, pos, 0.14);
  el.querySelectorAll(".v-parada").forEach((p) => {
    const k = +p.dataset.i, x = suave((t - 0.72) / 0.28), o = k === i ? (k < n - 1 ? 1 - x : 1) : k === i + 1 ? x : 0;
    p.style.opacity = o; p.style.visibility = o > 0.02 ? "visible" : "hidden";
  });
}
function vuelta() {
  const el = document.getElementById("vuelta"); if (!el || SIN_MOV.matches) return;
  const n = el.querySelectorAll(".v-capa").length, pos = sigue("vuelta", avance(el)) * n * 0.9999;
  const [i] = capas(el, pos, 0.08);
  document.getElementById("vuelta-n").textContent = `${i + 1} de ${n}`;
  document.getElementById("vuelta-i").style.transform = `scaleX(${pos / n})`;
  el.querySelector(".v-pista").style.opacity = 1 - lim(pos * 3);
}
function desfileMide() {
  const el = document.getElementById("desfile"), c = document.getElementById("carrusel"); if (!el || SIN_MOV.matches) return;
  el.style.height = `${innerHeight + Math.max(0, c.scrollWidth - c.clientWidth) * 0.7}px`;
}
function desfile() {
  const el = document.getElementById("desfile"), c = document.getElementById("carrusel"); if (!el || SIN_MOV.matches) return;
  const p = sigue("desfile", avance(el)); c.style.setProperty("--dx", `${-p * (c.scrollWidth - c.clientWidth)}px`);
  document.getElementById("desfile-i").style.transform = `scaleX(${p})`;
}
function alScroll() { lema(); viaje(); vuelta(); desfile(); cierre(); }
win.addEventListener("resize", () => { desfileMide(); alScroll(); });
let lemaPend = false;
function lema() {
  const sec = document.getElementById("confianza"), el = document.getElementById("lema"); if (!sec) return;
  // primero se enciende la frase palabra a palabra; después entran las cuatro razones, una a una
  const p = SIN_MOV.matches ? 1 : sigue("conf", avance(sec)), w = el.children, n = Math.round(lim(p / 0.42) * w.length);
  for (let i = 0; i < w.length; i++) w[i].classList.toggle("on", i < n);
  sec.querySelectorAll(".pasos li").forEach((li, i) => li.classList.toggle("on", p > 0.46 + i * 0.12));
}
win.addEventListener("scroll", () => { if (lemaPend) return; lemaPend = true; requestAnimationFrame(() => { lemaPend = false; alScroll(); }); }, { passive: true });
// Monta una página entera. Vale igual en el servidor que en el navegador; siempre da el mismo resultado para los mismos coches.
export function pagina(ruta) {
  NEUTRO = true;
  try {
    const [base, sl] = ruta.split("/"); let cuerpo, titulo = "", descripcion = "", coche = null, falta = false;
    if (base === "coches" && sl) {
      coche = COCHES.find((x) => x.slug === sl) || null; falta = !coche;
      cuerpo = coche ? ficha(coche) : noEsta();
      titulo = coche ? `${nombre(coche)}${coche.anio ? " de " + coche.anio : ""}, ${euros(coche.precio)}` : "Coche no disponible";
      if (coche) descripcion = [`${nombre(coche)} de ocasión en Tenerife`, coche.anio, kms(coche.km), coche.combustible, coche.cambio, coche.garantiaMeses && `${anios(coche.garantiaMeses)} de garantía`].filter(Boolean).join(", ") + ". Revisado en nuestro taller y con entrega gratis en cualquier isla.";
    } else if (base === "coches" || CATS[base]) {
      F = leeHash(base, ""); cuerpo = catalogo();
      titulo = (F.categoria === "premium" ? "Coches Premium" : F.categoria ? CATS[F.categoria] : "Coches de ocasión") + " en Tenerife";
      descripcion = `${COCHES.filter((c) => !F.categoria || c.categorias.includes(F.categoria)).length} ${F.categoria === "furgonetas" ? "furgonetas" : "coches"} de ocasión que pasan por nuestro taller antes de venderse, con hasta 2 años de garantía, financiación y entrega gratis en toda Canarias.`;
    } else if (base === "favoritos") { cuerpo = favoritos(); titulo = "Tus favoritos"; }
    else if (base === "404") { cuerpo = noEsta(true); titulo = "Página no encontrada"; falta = true; }
    else if (LEGAL[base]) { cuerpo = legal(base); titulo = LEGAL[base][0]; }
    else { cuerpo = inicio(); descripcion = "Coches de ocasión en La Laguna, Tenerife. Revisados en nuestro taller, con hasta 2 años de garantía, financiación hasta en 8 años y entrega gratis en cualquier isla."; }
    return { html: `<a href="#contenido" class="saltar" data-salta>Saltar al contenido</a>` + cabecera() + `<main id="contenido" tabindex="-1">${cuerpo}</main>` + pie() + navMovil(), titulo, descripcion, coche, falta };
  } finally { NEUTRO = false; }
}
// Pone en marcha la página ya montada: favoritos, filtros de la dirección, galería y efectos
let listo = false;
export function arranca(ruta) {
  if (listo) return; listo = true; RUTA = ruta;
  const [base, sl] = ruta.split("/");
  document.body.insertAdjacentHTML("beforeend", avisoCookies());
  document.querySelectorAll("[data-fav]").forEach((b) => { const si = lee("favs", []).includes(b.dataset.fav); b.setAttribute("aria-pressed", si); const t = b.querySelector("span"); if (t && si) t.textContent = "Guardado"; });
  cuentaFavs();
  if (base === "favoritos") pintaFavs();
  if (document.getElementById("lista")) {
    F = leeHash(base, location.search);
    document.querySelectorAll("[data-vista]").forEach((b) => b.setAttribute("aria-pressed", (b.dataset.vista === "lista") === vistaLista()));
    if (activos().length || F.orden !== "recientes") { document.querySelectorAll("#filtros select, #filtros input, #orden").forEach((x) => { if (x.type === "checkbox") x.checked = !!F.disp; else x.value = F[x.name]; }); resultado(false); }
  }
  if (base === "coches" && sl && COCHES.some((x) => x.slug === sl)) guarda("vistos", [sl, ...lee("vistos", []).filter((x) => x !== sl)].slice(0, 8));
  const hv = document.getElementById("hueco-vistos"), v = vistos();
  if (hv && v.length) hv.outerHTML = `<section class="ancho bloque bloque-vistos"><h2>Sigue donde lo dejaste</h2><div class="fila-mini">${v.slice(0, 6).map(mini).join("")}</div></section>`;
  S = {}; revelar(); desfileMide(); alScroll();
  document.querySelectorAll("#carrusel img").forEach((im) => im.addEventListener("load", desfileMide, { once: true }));
  const waB = document.getElementById("wa-ficha"), bm = document.getElementById("barra-movil");
  if (waB && bm && "IntersectionObserver" in window) { obs = new IntersectionObserver(([e]) => { const v = !e.isIntersecting && e.boundingClientRect.top < 0; bm.classList.toggle("visible", v); document.body.classList.toggle("con-barra", v); }); obs.observe(waB); }
  calcula();
  const p = document.getElementById("pista"); if (p) p.addEventListener("scroll", marcaFoto, { passive: true });
  const a = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (a && base === "") aAncla(a);
}
function pintaFavs() { const f = document.getElementById("favoritos"); if (f) { f.outerHTML = favoritos(); revelar(); } }
let anclaT = [];
function aAncla(a) {
  anclaT.forEach(clearTimeout);
  const va = () => window.scrollTo({ top: a.getBoundingClientRect().top + scrollY - (document.querySelector(".barra")?.offsetHeight || 0) - 16, behavior: "instant" });
  va(); anclaT = [250, 700, 1400].map((t) => setTimeout(va, t));
  const para = () => { anclaT.forEach(clearTimeout); ["wheel", "touchstart", "keydown"].forEach((e) => removeEventListener(e, para)); };
  ["wheel", "touchstart", "keydown"].forEach((e) => addEventListener(e, para, { passive: true }));
}
function noEsta(otra) {
  return `<div class="ancho catalogo"><div class="vacio">${otra ? "<h1>Esta página no existe</h1><p>Puede que la dirección esté mal escrita o que la página haya cambiado de sitio. Desde aquí llegas a todos los coches.</p>" : "<h1>Este coche ya no está disponible</h1><p>Lo más probable es que se haya vendido. Entran coches cada semana: mira los últimos o dinos qué buscas y te avisamos.</p>"}
    <div class="vacio-botones"><a class="boton" href="/coches">Ver todos los coches</a><a class="boton boton-wa" target="_blank" rel="noopener noreferrer" href="${wa("Hola, buscaba un coche que ya no está en vuestra web. ¿Me ayudáis a encontrar uno parecido?")}">${ICO.wa}Decidnos qué buscas</a></div></div>
    <h2 class="cerca">Acaban de llegar</h2><div class="rejilla">${nuevos().map((c) => tarjeta(c)).join("")}</div></div>`;
}
const PEND = (t) => `<span class="pendiente">[${t}]</span>`;
const LEGAL = {
  "aviso-legal": ["Aviso legal", `
    <h2>Quién está detrás de esta web</h2>
    <p>Titular: ${PEND("razón social")}. NIF: ${PEND("NIF")}. Domicilio: Camino La Piconera, 1, San Miguel de Geneto, 38296 San Cristóbal de La Laguna, Santa Cruz de Tenerife. Teléfono: ${TEL}. Correo: enriquecruzautomoviles@gmail.com. ${PEND("datos de inscripción en el Registro Mercantil, si es sociedad")}.</p>
    <h2>Sobre los coches anunciados</h2>
    <p>Los precios, kilómetros y fotos son los de cada vehículo en el momento de publicarlo. Puede haber errores o cambios: la oferta en firme es la que os confirmemos por escrito. Las cuotas de financiación son orientativas y dependen de la aprobación de la entidad financiera.</p>
    <h2>Uso de la web</h2>
    <p>Los textos, fotos y el diseño pertenecen a Enrique Cruz Automóviles. No se pueden copiar con fines comerciales sin permiso.</p>`],
  privacidad: ["Política de privacidad", `
    <h2>Qué datos recogemos</h2>
    <p>Solo los que nos das tú: tu nombre y tu teléfono cuando pides que te llamemos, y lo que nos escribas por WhatsApp o por correo.</p>
    <h2>Para qué los usamos</h2>
    <p>Para responderte sobre el coche que te interesa y, si lo pides, avisarte cuando entre uno. No los cedemos a nadie, salvo a la financiera si decides financiar y nos lo autorizas.</p>
    <h2>Cuánto tiempo los guardamos</h2>
    <p>${PEND("plazo de conservación, por ejemplo 12 meses desde el último contacto")}.</p>
    <h2>Tus derechos</h2>
    <p>Puedes pedir ver, corregir o borrar tus datos escribiendo a enriquecruzautomoviles@gmail.com. Responsable: ${PEND("razón social y NIF")}. Si no quedas conforme puedes reclamar ante la Agencia Española de Protección de Datos.</p>`],
  cookies: ["Cookies", `
    <h2>Qué guarda esta web en tu móvil u ordenador</h2>
    <p>Solo lo necesario para que funcione: tus coches favoritos, los últimos que has visto y cómo prefieres ver el listado. Se guarda en tu propio dispositivo y no sale de él.</p>
    <h2>Lo que no hacemos</h2>
    <p>No usamos cookies de publicidad ni vendemos datos de navegación. ${PEND("si se añade un medidor de visitas, se explicará aquí y se pedirá permiso")}.</p>
    <h2>Cómo borrarlo</h2>
    <p>Borrando los datos de navegación de esta web en los ajustes de tu navegador.</p>`],
};
const legal = (h) => `<div class="ancho legal"><h1>${LEGAL[h][0]}</h1><p class="nota">Borrador. Lo marcado entre corchetes lo tiene que completar y revisar el concesionario con su asesoría.</p>${LEGAL[h][1]}</div>`;
const avisoCookies = () => (lee("aviso", 0) ? "" : `<div class="aviso-cookies" role="region" aria-label="Aviso de cookies"><p>Solo guardamos tus favoritos en tu dispositivo. Sin cookies de publicidad. <a href="/cookies">Más información</a></p><button class="boton" data-aviso>Entendido</button></div>`);
function cuentaFavs() { const n = favs().length; document.querySelectorAll("[data-nfav]").forEach((b) => { b.textContent = n || ""; b.hidden = !n; }); }
function buscaPinta() {
  const q = document.getElementById("busca-q").value.trim(), r = document.getElementById("busca-res");
  if (!q) { const v = vistos().slice(0, 4); r.innerHTML = `<h2>Búsquedas rápidas</h2>${rapidos()}${v.length ? `<h2>Vistos recientemente</h2>${v.map(mini).join("")}` : ""}`; return; }
  const l = COCHES.filter((c) => coincide(c, q)).sort(POR.recientes);
  r.innerHTML = l.length
    ? `<p class="busca-n" aria-live="polite">${l.length === 1 ? "1 coche" : l.length + " coches"}</p>${l.slice(0, 6).map(mini).join("")}${l.length > 6 ? `<button class="boton ancho-total" form="busca-form">Ver los ${l.length} coches</button>` : ""}`
    : `<p class="busca-n" aria-live="polite">No tenemos nada con «${esc(q)}» ahora mismo. Prueba con la marca o con el tipo de coche.</p>${rapidos()}`;
}
function buscaAbrir() { const b = document.getElementById("busca"); b.hidden = false; document.body.style.overflow = "hidden"; buscaPinta(); document.getElementById("busca-q").focus(); }
function buscaCerrar() { const b = document.getElementById("busca"); if (!b || b.hidden) return false; b.hidden = true; document.body.style.overflow = ""; return true; }
function filtrosPanel(abre) { const f = document.getElementById("filtros"); if (!f) return; f.classList.toggle("abierto", abre); document.body.classList.toggle("filtrando", abre); }
function ir(url) { location.href = url; }

doc.addEventListener("submit", (e) => {
  if (e.target.id === "busca-form") { e.preventDefault(); const q = document.getElementById("busca-q").value.trim(); buscaCerrar(); ir(hashDe({ ...VACIO, q, orden: /barat|economic/.test(plano(q)) ? "barato" : "recientes" })); }
  else if (e.target.id === "interes") {
    e.preventDefault(); const f = e.target, b = f.querySelector("button"), d = new FormData(f), coche = f.dataset.coche;
    const datos = { nombre: String(d.get("nombre") || "").trim().slice(0, 80), telefono: String(d.get("telefono") || "").trim().slice(0, 30), coche, slug: f.dataset.slug };
    const bien = () => (f.outerHTML = '<p class="aviso" role="status"><b>Recibido.</b> Te llamamos en horario de lunes a viernes, de 9:00 a 19:00.</p>');
    const porWa = () => { window.open(wa(`Hola, soy ${datos.nombre}. Me interesa el ${coche}. ¿Me podéis llamar al ${datos.telefono}?`), "_blank", "noopener"); f.outerHTML = '<p class="aviso" role="status">Te hemos abierto WhatsApp con el mensaje ya escrito: solo tienes que enviarlo.</p>'; };
    if (!ganchos.solicitud) return porWa();
    b.disabled = true; b.textContent = "Enviando…";
    ganchos.solicitud(datos).then(bien, porWa);
  }
});
doc.addEventListener("change", (e) => {
  if (e.target.closest("#filtros") || e.target.id === "orden") { F[e.target.name] = e.target.type === "checkbox" ? (e.target.checked ? "1" : "") : e.target.value.trim(); resultado(true); }
  if (e.target.closest("#calc")) calcula();
});
let tecleo = null;
doc.addEventListener("input", (e) => {
  if (e.target.closest("#calc")) calcula();
  if (e.target.id === "busca-q") buscaPinta();
  if (e.target.name === "q" && e.target.closest("#filtros")) { clearTimeout(tecleo); tecleo = setTimeout(() => { F.q = e.target.value.trim(); resultado(false); }, 200); }
});
function visorAbrir(i) {
  const v = document.getElementById("visor"), p = document.getElementById("visor-pista"); if (!v) return;
  p.querySelectorAll("img[data-src]").forEach((im) => { im.src = im.dataset.src; im.removeAttribute("data-src"); });
  v.hidden = false; document.body.style.overflow = "hidden";
  p.scrollTo({ left: i * p.clientWidth, behavior: "auto" }); visorMarca();
  v.querySelector("[data-cerrar]").focus();
}
function visorActual() { const p = document.getElementById("visor-pista"); return Math.round(p.scrollLeft / p.clientWidth); }
function visorMarca() { const p = document.getElementById("visor-pista"); document.getElementById("visor-contador").textContent = `${visorActual() + 1} de ${p.children.length}`; }
function visorIr(i) { const p = document.getElementById("visor-pista"), n = p.children.length; p.scrollTo({ left: ((i + n) % n) * p.clientWidth, behavior: SIN_MOV.matches ? "auto" : "smooth" }); }
function visorCerrar() {
  const v = document.getElementById("visor"); if (!v || v.hidden) return;
  const i = visorActual(); v.hidden = true; document.body.style.overflow = ""; v.querySelectorAll(".zoom").forEach((d) => d.classList.remove("zoom"));
  const p = document.getElementById("pista"); p.scrollTo({ left: i * p.clientWidth, behavior: "auto" }); document.getElementById("galeria").focus();
}
doc.addEventListener("scroll", (e) => { if (e.target.id === "visor-pista") visorMarca(); }, true);
doc.addEventListener("click", (e) => {
  if (e.target.closest("#pista") && e.target.tagName === "IMG") return visorAbrir(fotoActual());
  if (e.target.closest("#visor-pista") && e.target.tagName === "IMG") { const d = e.target.parentElement, r = e.target.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
    if (d.classList.toggle("zoom")) { d.scrollLeft = fx * d.scrollWidth - d.clientWidth / 2; d.scrollTop = fy * d.scrollHeight - d.clientHeight / 2; } return; }
  const cp = e.target.closest("[data-compartir]");
  if (cp) { const d = { title: cp.dataset.compartir, text: `Mira este ${cp.dataset.compartir} en Enrique Cruz Automóviles`, url: location.href }, t = cp.querySelector("span");
    const hecho = () => { t.textContent = "Enlace copiado"; setTimeout(() => (t.textContent = "Enviar a alguien"), 2200); };
    try { if (navigator.share) navigator.share(d).catch(() => {}); else navigator.clipboard.writeText(d.url).then(hecho, hecho); } catch { hecho(); } return; }
  const x = e.target.closest("[data-busca],[data-busca-cerrar],[data-fav],[data-fuera],[data-abre-filtros],[data-cierra-filtros],[data-vista],[data-cat],[data-baja],[data-salta],[data-aviso]");
  if (x) {
    if (x.matches("[data-busca]")) buscaAbrir();
    else if (x.matches("[data-busca-cerrar]")) buscaCerrar();
    else if (x.dataset.fav) {
      const sl = x.dataset.fav, l = lee("favs", []), ya = l.includes(sl); guarda("favs", ya ? l.filter((y) => y !== sl) : [...l, sl]);
      document.querySelectorAll(`[data-fav="${sl}"]`).forEach((b) => { b.setAttribute("aria-pressed", !ya); const t = b.querySelector("span"); if (t) t.textContent = ya ? "Guardar" : "Guardado"; });
      cuentaFavs(); if (RUTA === "favoritos") pintaFavs();
    }
    else if (x.dataset.fuera) { F[x.dataset.fuera] = ""; pintaFiltros(); }
    else if (x.matches("[data-abre-filtros]")) filtrosPanel(true);
    else if (x.matches("[data-cierra-filtros]")) filtrosPanel(false);
    else if (x.dataset.vista) { guarda("vista", x.dataset.vista); resultado(true); }
    else if (x.matches("[data-cat]")) return;
    else if ("salta" in x.dataset) { e.preventDefault(); document.getElementById("contenido").focus(); }
    else if ("aviso" in x.dataset) { guarda("aviso", 1); x.closest(".aviso-cookies").remove(); }
    else if (x.dataset.baja) { e.preventDefault(); document.getElementById(x.dataset.baja).scrollIntoView(); }
    return;
  }
  if (e.target.id === "busca") return buscaCerrar();
  const u = e.target.closest("[data-hero],[data-carrusel],[data-visor],[data-cerrar]");
  if (u) {
    if (u.dataset.hero) heroIr(+u.dataset.hero);
    else if (u.dataset.carrusel) { const c = document.getElementById("carrusel"); c.scrollBy({ left: +u.dataset.carrusel * c.clientWidth * 0.8, behavior: SIN_MOV.matches ? "auto" : "smooth" }); }
    else if (u.dataset.visor) visorIr(visorActual() + +u.dataset.visor);
    else visorCerrar();
    return;
  }
  const t = e.target.closest("[data-quitar],[data-ir],[data-foto]"); if (!t) return;
  if (t.matches("[data-quitar]")) { const cat = F.categoria; F = { ...VACIO, orden: F.orden, categoria: cat }; pintaFiltros(); }
  else if (t.dataset.ir) irFoto(fotoActual() + +t.dataset.ir);
  else if (t.dataset.foto) irFoto(+t.dataset.foto);
});
function pintaFiltros() { document.querySelectorAll("#filtros select, #filtros input").forEach((s) => { if (s.type === "checkbox") s.checked = !!F.disp; else s.value = F[s.name]; }); resultado(true); }
// Las tarjetas enseñan más fotos al pasar el ratón
let ciclo = null;
function cicloFin() {
  if (!ciclo) return; clearInterval(ciclo.t);
  ciclo.base.srcset = ciclo.srcset; ciclo.base.src = ciclo.src; ciclo.sobre.remove(); ciclo.tiras.remove(); ciclo = null;
}
doc.addEventListener("mouseover", (e) => {
  const caja = e.target.closest && e.target.closest(".tarjeta-foto");
  if (ciclo && ciclo.caja !== caja) cicloFin();
  if (!caja || ciclo || !matchMedia("(hover: hover)").matches) return;
  const c = COCHES.find((x) => x.slug === caja.closest("[data-slug]").dataset.slug), fotos = c.fotos.slice(0, 5).map((f) => foto(f, 640));
  if (fotos.length < 2) return;
  const base = caja.querySelector("img"), sobre = document.createElement("img"), tiras = document.createElement("span");
  sobre.className = "sobre"; sobre.alt = ""; tiras.className = "tiras"; tiras.innerHTML = fotos.map((_, i) => `<i${i ? "" : ' class="on"'}></i>`).join("");
  caja.append(sobre, tiras);
  let i = 0;
  const paso = () => {
    i = (i + 1) % fotos.length; const pre = new Image();
    pre.onload = () => { if (!ciclo || ciclo.caja !== caja) return; sobre.src = fotos[i]; sobre.style.opacity = 1;
      [...tiras.children].forEach((x, n) => x.classList.toggle("on", n === i));
      setTimeout(() => { if (ciclo && ciclo.caja === caja) { base.removeAttribute("srcset"); base.src = fotos[i]; sobre.style.opacity = 0; } }, 380); };
    pre.src = fotos[i];
  };
  ciclo = { caja, base, sobre, tiras, fotos, src: base.src, srcset: base.srcset, t: setInterval(paso, 1300) }; setTimeout(() => ciclo && ciclo.caja === caja && i === 0 && paso(), 350);
});
doc.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && (buscaCerrar() || (filtrosPanel(false), false))) return;
  const v = document.getElementById("visor");
  if (v && !v.hidden) {
    if (e.key === "Escape") visorCerrar();
    if (e.key === "ArrowRight") visorIr(visorActual() + 1);
    if (e.key === "ArrowLeft") visorIr(visorActual() - 1);
    if (e.key === "Tab") { const f = [...v.querySelectorAll("button")], i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
    return;
  }
  if (e.target.id === "carrusel") { const c = e.target; if (e.key === "ArrowRight") c.scrollBy({ left: 300, behavior: "smooth" }); if (e.key === "ArrowLeft") c.scrollBy({ left: -300, behavior: "smooth" }); return; }
  if (!e.target.closest || !e.target.closest("#galeria")) return;
  if (e.key === "ArrowRight") irFoto(fotoActual() + 1);
  if (e.key === "ArrowLeft") irFoto(fotoActual() - 1);
});
