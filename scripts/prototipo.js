const COCHES = __DATOS__;
const TEL = "618 300 448", CATS = { premium: "Premium", furgonetas: "Furgonetas", oportunidades: "Oportunidades" };
const miles = (n) => Math.round(n).toLocaleString("es-ES", { useGrouping: "always" });
const euros = (n) => (n == null ? "Consultar" : miles(n) + " €");
const kms = (n) => (n == null ? null : miles(n) + " km");
const nombre = (c) => `${c.marca} ${c.modelo}`;
const esc = (s) => String(s).replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
const wa = (t) => `https://wa.me/34618300448?text=${encodeURIComponent(t)}`;
const VACIO = { marca: "", categoria: "", max: "", combustible: "", cambio: "", kmMax: "", orden: "recientes" };
let F = { ...VACIO };
const app = document.getElementById("app");

const opciones = (lista, sel, primera) =>
  `<option value="">${primera}</option>` + lista.map(([v, t]) => `<option value="${esc(v)}"${String(sel) === String(v) ? " selected" : ""}>${esc(t)}</option>`).join("");
const PRECIOS = [10000, 15000, 20000, 30000, 40000, 50000].map((p) => [p, euros(p)]);
const MARCAS = [...new Set(COCHES.map((c) => c.marca))].sort().map((m) => [m, m]);

const datosLinea = (c) => `<ul class="tarjeta-datos">${[c.anio, kms(c.km), c.combustible, c.cambio].filter(Boolean).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
const tarjeta = (c) => `
  <a href="#coche-${c.slug}" class="tarjeta">
    <div class="tarjeta-foto"><img src="${c.fotos[0]}" alt="${esc(nombre(c))}" loading="lazy">${c.proximamente ? '<span class="sello">Próximamente</span>' : ""}</div>
    <div class="tarjeta-cuerpo">
      <h3><span>${esc(c.marca)}</span> ${esc(c.modelo)}</h3>
      ${datosLinea(c)}
      <div class="tarjeta-pie"><strong class="precio">${euros(c.precio)}</strong>${c.garantiaMeses ? `<span class="garantia">${c.garantiaMeses} meses de garantía</span>` : ""}</div>
    </div>
  </a>`;

const cabecera = () => `
  <header>
    <div class="rotulo"><div class="ancho rotulo-in"><a href="tel:+34618300448" class="rotulo-tel">${TEL}</a><span>Lunes a viernes, de 9:00 a 19:00</span></div></div>
    <div class="barra"><div class="ancho barra-in">
      <a href="#inicio" class="logo" aria-label="Enrique Cruz Automóviles, inicio"><img src="logo.jpg" alt="Enrique Cruz Automóviles" width="300" height="118"></a>
      <nav aria-label="Principal">
        <a href="#coches">Todos los coches</a><a href="#premium">Premium</a><a href="#furgonetas">Furgonetas</a>
        <a href="#financiacion">Financiación</a><a href="#contacto">Dónde estamos</a>
      </nav>
    </div></div>
  </header>`;

const pie = () => `
  <footer id="pie-contacto">
    <div class="ancho pie">
      <div>
        <h2>Ven a ver los coches</h2>
        <p class="pie-dir">Camino La Piconera, 1<br>San Miguel de Geneto<br>38296 San Cristóbal de La Laguna, Tenerife</p>
        <a class="enlace" href="https://www.google.com/maps/search/?api=1&query=Enrique+Cruz+Autom%C3%B3viles+Camino+La+Piconera+1+La+Laguna" target="_blank" rel="noreferrer">Abrir en Google Maps</a>
      </div>
      <dl class="pie-datos">
        <div><dt>Horario</dt><dd>Lunes a viernes, de 9:00 a 19:00</dd></div>
        <div><dt>Teléfono</dt><dd><a href="tel:+34618300448">${TEL}</a></dd></div>
        <div><dt>WhatsApp</dt><dd><a href="${wa("Hola, quiero información sobre vuestros coches.")}" target="_blank" rel="noreferrer">Escribir al ${TEL}</a></dd></div>
        <div><dt>Correo</dt><dd><a href="mailto:enriquecruzautomoviles@gmail.com">enriquecruzautomoviles@gmail.com</a></dd></div>
      </dl>
    </div>
    <div class="ancho pie-legal"><span>© ${new Date().getFullYear()} Enrique Cruz Automóviles</span><span>Prototipo de diseño. Los formularios todavía no envían datos.</span></div>
  </footer>`;

function inicio() {
  const portada = COCHES.find((c) => c.slug.includes("clase-g")) || COCHES[0];
  const recientes = COCHES.filter((c) => !c.proximamente).slice(0, 8);
  const fotoDe = { premium: "serie-3-330", furgonetas: "opel-vivaro", oportunidades: "seat-arona" };
  const puertas = Object.keys(CATS).map((k) => {
    const l = COCHES.filter((c) => c.categorias.includes(k));
    return { k, n: l.length, desde: Math.min(...l.map((c) => c.precio ?? Infinity)), foto: (l.find((c) => c.slug.includes(fotoDe[k])) || l[0]).fotos[0] };
  });
  return `
  <section class="portada">
    <div class="portada-texto">
      <h1>Coches revisados en nuestro taller antes de salir a la venta</h1>
      <p>${COCHES.length} coches y furgonetas en La Laguna, con hasta 24 meses de garantía y entrega gratuita en todas las Islas Canarias.</p>
      <form class="buscador" id="buscador">
        <label>Marca<select name="marca">${opciones(MARCAS, "", "Todas")}</select></label>
        <label>Precio hasta<select name="max">${opciones(PRECIOS, "", "Sin límite")}</select></label>
        <button class="boton">Ver coches</button>
      </form>
    </div>
    <a href="#coche-${portada.slug}" class="portada-foto">
      <img src="${portada.fotos[0]}" alt="${esc(nombre(portada))} delante del concesionario">
      <span class="cartel"><span class="cartel-nombre">${esc(nombre(portada))}</span><span class="cartel-datos">${portada.anio}, ${kms(portada.km)}</span><strong>${euros(portada.precio)}</strong></span>
    </a>
  </section>
  <section class="ancho bloque">
    <div class="bloque-cab"><h2>Recién llegados</h2><a href="#coches" class="enlace">Ver los ${COCHES.length} coches</a></div>
    <div class="rejilla">${recientes.map(tarjeta).join("")}</div>
  </section>
  <section class="ancho bloque">
    <h2>Busca por lo que necesitas</h2>
    <div class="puertas">${puertas.map((p) => `
      <a href="#${p.k}" class="puerta"><img src="${p.foto}" alt="" loading="lazy">
        <span class="puerta-texto"><strong>${CATS[p.k]}</strong><span>${p.n} vehículos, desde ${euros(p.desde)}</span></span></a>`).join("")}
    </div>
  </section>
  <section class="confianza"><div class="ancho confianza-in">
    <h2>Detrás de cada coche hay un taller con más de 60 años</h2>
    <ul>
      <li><strong>Taller propio</strong>Todos los vehículos pasan por Talleres Juan Cruz antes de anunciarse.</li>
      <li><strong>Garantía de 12 o 24 meses</strong>Cada ficha indica la que corresponde a ese vehículo.</li>
      <li><strong>Entrega en toda Canarias</strong>Te llevamos el coche a tu isla sin coste.</li>
      <li><strong>Fotos reales</strong>Las fotos y los kilómetros son los del vehículo anunciado.</li>
    </ul>
  </div></section>
  <section class="ancho bloque financia" id="sec-financiacion">
    <div><h2>Financiación a hasta 8 años</h2><p>Nos encargamos de todos los trámites. Dinos qué coche te interesa y te preparamos una simulación sin compromiso.</p></div>
    <div class="financia-acciones">
      <a class="boton" href="${wa("Hola, quiero una simulación de financiación.")}" target="_blank" rel="noreferrer">Pedir simulación por WhatsApp</a>
      <a class="boton boton-2" href="#coches">Elegir coche primero</a>
    </div>
  </section>`;
}

function filtrados() {
  const r = COCHES.filter((c) =>
    (!F.marca || c.marca === F.marca) && (!F.categoria || c.categorias.includes(F.categoria)) &&
    (!F.max || (c.precio ?? Infinity) <= +F.max) && (!F.combustible || c.combustible === F.combustible) &&
    (!F.cambio || c.cambio === F.cambio) && (!F.kmMax || (c.km ?? Infinity) <= +F.kmMax));
  const por = {
    recientes: (a, b) => b.fecha.localeCompare(a.fecha), barato: (a, b) => (a.precio ?? Infinity) - (b.precio ?? Infinity),
    caro: (a, b) => (b.precio ?? 0) - (a.precio ?? 0), km: (a, b) => (a.km ?? Infinity) - (b.km ?? Infinity), nuevo: (a, b) => (b.anio ?? 0) - (a.anio ?? 0),
  };
  return r.sort(por[F.orden]);
}
function resultado() {
  const l = filtrados();
  const activos = Object.keys(VACIO).filter((k) => k !== "orden" && F[k]).length;
  const q = document.getElementById("quitar"); if (q) { q.hidden = !activos; q.textContent = `Quitar filtros (${activos})`; }
  document.getElementById("cuenta").textContent = l.length === 1 ? "1 coche" : `${l.length} coches`;
  document.getElementById("lista").innerHTML = l.length
    ? `<div class="rejilla">${l.map(tarjeta).join("")}</div>`
    : `<div class="vacio"><p>Ningún coche cumple todos esos filtros ahora mismo.</p><button class="boton" data-quitar>Quitar filtros</button></div>`;
}
function catalogo() {
  const comb = [...new Set(COCHES.map((c) => c.combustible).filter(Boolean))].sort().map((x) => [x, x]);
  const KM = [25000, 50000, 75000, 100000, 150000].map((k) => [k, miles(k) + " km"]);
  const pest = (k, t) => `<a href="#${k || "coches"}" role="button" aria-pressed="${F.categoria === k}">${t}</a>`;
  return `
  <div class="ancho catalogo">
    <div class="catalogo-cab">
      <h1>${F.categoria ? CATS[F.categoria] : "Todos los coches"}</h1>
      <div class="pestanas" role="group" aria-label="Tipo de vehículo">${pest("", "Todos")}${Object.entries(CATS).map(([k, v]) => pest(k, v)).join("")}</div>
    </div>
    <div class="catalogo-cuerpo">
      <aside class="filtros" aria-label="Filtros" id="filtros">
        <label>Marca<select name="marca">${opciones(MARCAS, F.marca, "Todas")}</select></label>
        <label>Precio hasta<select name="max">${opciones(PRECIOS, F.max, "Sin límite")}</select></label>
        <label>Kilómetros hasta<select name="kmMax">${opciones(KM, F.kmMax, "Sin límite")}</select></label>
        <label>Combustible<select name="combustible">${opciones(comb, F.combustible, "Todos")}</select></label>
        <label>Cambio<select name="cambio">${opciones([["Manual", "Manual"], ["Automático", "Automático"]], F.cambio, "Todos")}</select></label>
        <button class="quitar" id="quitar" data-quitar hidden></button>
      </aside>
      <div>
        <div class="resultado-cab">
          <p id="cuenta" aria-live="polite"></p>
          <label class="orden">Ordenar por<select name="orden" id="orden">${[["recientes", "Más recientes"], ["barato", "Precio, de menor a mayor"], ["caro", "Precio, de mayor a menor"], ["km", "Menos kilómetros"], ["nuevo", "Año más reciente"]].map(([v, t]) => `<option value="${v}"${F.orden === v ? " selected" : ""}>${t}</option>`).join("")}</select></label>
        </div>
        <div id="lista"></div>
      </div>
    </div>
  </div>`;
}

function ficha(c) {
  const cat = c.categorias[0];
  const datos = [["Año", c.anio], ["Kilómetros", kms(c.km)], ["Combustible", c.combustible], ["Cambio", c.cambio],
    ["Potencia", c.potencia && `${c.potencia} CV`], ["Cilindrada", c.cilindrada && `${miles(c.cilindrada)} cc`], ["Caja de cambios", c.caja],
    ["Tracción", c.traccion], ["Color", c.color], ["Puertas", c.puertas], ["Plazas", c.plazas], ["Garantía", c.garantiaMeses && `${c.garantiaMeses} meses`]].filter(([, v]) => v);
  const parecidos = COCHES.filter((x) => x.slug !== c.slug && (cat ? x.categorias.includes(cat) : true))
    .sort((a, b) => Math.abs((a.precio ?? 0) - (c.precio ?? 0)) - Math.abs((b.precio ?? 0) - (c.precio ?? 0))).slice(0, 3);
  const n = c.fotos.length;
  return `
  <div class="ancho ficha">
    <nav class="migas" aria-label="Estás en"><a href="#coches">Todos los coches</a>${cat ? `<a href="#${cat}">${CATS[cat]}</a>` : ""}<span aria-current="page">${esc(nombre(c))}</span></nav>
    <div class="ficha-cuerpo">
      <div class="ficha-izq">
        <div class="galeria" id="galeria" tabindex="0" aria-label="Fotos del vehículo">
          <div class="galeria-principal">
            <div class="galeria-pista" id="pista">${c.fotos.map((f, i) => `<img src="${f}" alt="${esc(nombre(c))}, foto ${i + 1} de ${n}"${i ? ' loading="lazy"' : ""}>`).join("")}</div>
            ${n > 1 ? `<button class="flecha flecha-izq" data-ir="-1" aria-label="Foto anterior">‹</button><button class="flecha flecha-der" data-ir="1" aria-label="Foto siguiente">›</button><span class="contador" id="contador">1 de ${n}</span>` : ""}
          </div>
          ${n > 1 ? `<div class="miniaturas">${c.fotos.map((f, i) => `<button data-foto="${i}" aria-label="Ver foto ${i + 1}" aria-pressed="${i === 0}"><img src="${f}" alt="" loading="lazy"></button>`).join("")}</div>` : ""}
        </div>
        <section>
          <h2>Características</h2>
          <dl class="tabla">${datos.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
          <p class="nota">Las fotos, el modelo y los kilómetros corresponden al vehículo anunciado, salvo error tipográfico.</p>
        </section>
        ${c.precio ? `
        <section class="calc" id="calc" data-precio="${c.precio}">
          <h2>Calcula tu cuota</h2>
          <div class="calc-cuerpo">
            <div class="calc-campos">
              <label>Entrada: <b id="c-entrada-t"></b><input type="range" id="c-entrada" min="0" max="${Math.floor((c.precio * 0.8) / 500) * 500}" step="500" value="${Math.round((c.precio * 0.2) / 500) * 500}"></label>
              <label>Plazo<select id="c-meses">${[24, 36, 48, 60, 72, 84, 96].map((m) => `<option value="${m}"${m === 72 ? " selected" : ""}>${m} meses (${m / 12} años)</option>`).join("")}</select></label>
              <label>Interés anual de ejemplo (%)<input type="number" id="c-tin" min="0" max="20" step="0.01" value="8.99"></label>
            </div>
            <div class="calc-resultado" aria-live="polite"><span>Cuota aproximada</span><strong id="c-cuota"></strong><span id="c-detalle"></span></div>
          </div>
          <p class="nota">Cálculo orientativo con un interés de ejemplo. La cuota real depende de la financiera y te la confirmamos sin compromiso.</p>
        </section>` : ""}
      </div>
      <aside class="ficha-der">
        ${c.proximamente ? '<span class="sello sello-fijo">Próximamente</span>' : ""}
        <h1><span>${esc(c.marca)}</span> ${esc(c.modelo)}</h1>
        ${datosLinea(c)}
        <div class="cartel cartel-ficha"><span class="cartel-nombre">Precio al contado o financiado</span><strong>${euros(c.precio)}</strong></div>
        <a class="boton ancho-total" target="_blank" rel="noreferrer" href="${wa(`Hola, he visto el ${nombre(c)}${c.anio ? ` de ${c.anio}` : ""} en vuestra web y quiero más información.`)}">Preguntar por WhatsApp</a>
        <a class="boton boton-2 ancho-total" href="tel:+34618300448">Llamar al ${TEL}</a>
        <ul class="incluye">${c.garantiaMeses ? `<li>${c.garantiaMeses} meses de garantía</li>` : ""}<li>Revisado en Talleres Juan Cruz</li><li>Entrega gratuita en toda Canarias</li><li>Puedes probarlo sin compromiso</li></ul>
        <form class="interes" id="interes">
          <h2>¿Prefieres que te llamemos?</h2>
          <label>Nombre<input name="nombre" required autocomplete="name"></label>
          <label>Teléfono<input name="telefono" type="tel" required autocomplete="tel"></label>
          <button class="boton boton-2 ancho-total">Pedir que me llamen</button>
        </form>
      </aside>
    </div>
    ${parecidos.length ? `<section class="bloque"><h2>Otros coches parecidos</h2><div class="rejilla">${parecidos.map(tarjeta).join("")}</div></section>` : ""}
  </div>`;
}

function calcula() {
  const el = document.getElementById("calc"); if (!el) return;
  const precio = +el.dataset.precio, entrada = +document.getElementById("c-entrada").value;
  const meses = +document.getElementById("c-meses").value, tin = +document.getElementById("c-tin").value || 0;
  const imp = precio - entrada, i = tin / 100 / 12;
  const cuota = i === 0 ? imp / meses : (imp * i) / (1 - Math.pow(1 + i, -meses));
  document.getElementById("c-entrada-t").textContent = euros(entrada);
  document.getElementById("c-cuota").textContent = `${miles(cuota)} € al mes`;
  document.getElementById("c-detalle").textContent = `Financias ${euros(imp)} en ${meses} meses`;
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

function pinta(conservaFiltros) {
  const h = (location.hash || "#inicio").slice(1);
  let cuerpo, ancla = null;
  if (h.startsWith("coche-")) {
    const c = COCHES.find((x) => x.slug === h.slice(6));
    cuerpo = c ? ficha(c) : `<div class="ancho catalogo"><div class="vacio"><p>Ese coche ya no está disponible.</p><a class="boton" href="#coches">Ver todos los coches</a></div></div>`;
  } else if (h === "coches" || CATS[h]) {
    if (!conservaFiltros) F = { ...VACIO, orden: F.orden };
    F.categoria = CATS[h] ? h : "";
    cuerpo = catalogo();
  } else { cuerpo = inicio(); if (h === "financiacion") ancla = "sec-financiacion"; if (h === "contacto") ancla = "pie-contacto"; }
  app.innerHTML = cabecera() + `<main>${cuerpo}</main>` + pie();
  if (document.getElementById("lista")) resultado();
  calcula();
  const p = document.getElementById("pista"); if (p) p.addEventListener("scroll", marcaFoto, { passive: true });
  const a = ancla && document.getElementById(ancla);
  if (a) a.scrollIntoView(); else window.scrollTo(0, 0);
}

let conserva = false;
window.addEventListener("hashchange", () => { pinta(conserva); conserva = false; });
document.addEventListener("submit", (e) => {
  e.preventDefault();
  if (e.target.id === "buscador") {
    F = { ...VACIO, marca: e.target.marca.value, max: e.target.max.value };
    conserva = true; location.hash = "coches";
  } else if (e.target.id === "interes") {
    e.target.outerHTML = '<p class="aviso" role="status">En el prototipo este formulario todavía no envía nada. En la web final recibiréis la solicitud en el panel y por correo.</p>';
  }
});
document.addEventListener("change", (e) => {
  if (e.target.closest("#filtros") || e.target.id === "orden") { F[e.target.name] = e.target.value; resultado(); }
  if (e.target.closest("#calc")) calcula();
});
document.addEventListener("input", (e) => { if (e.target.closest("#calc")) calcula(); });
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-quitar],[data-ir],[data-foto],a[href='#contacto'],a[href='#financiacion']"); if (!t) return;
  if (t.matches("[data-quitar]")) { const cat = F.categoria; F = { ...VACIO, orden: F.orden, categoria: cat }; pintaFiltros(); }
  else if (t.dataset.ir) irFoto(fotoActual() + +t.dataset.ir);
  else if (t.dataset.foto) irFoto(+t.dataset.foto);
  else if (t.getAttribute("href") === location.hash) { e.preventDefault(); pinta(); }
});
function pintaFiltros() { document.querySelectorAll("#filtros select").forEach((s) => (s.value = F[s.name])); resultado(); }
document.addEventListener("keydown", (e) => {
  if (!e.target.closest || !e.target.closest("#galeria")) return;
  if (e.key === "ArrowRight") irFoto(fotoActual() + 1);
  if (e.key === "ArrowLeft") irFoto(fotoActual() - 1);
});
pinta();
