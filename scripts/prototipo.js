const COCHES = __DATOS__;
const TEL = "618 300 448", CATS = { premium: "Premium", furgonetas: "Furgonetas", oportunidades: "Oportunidades" };
const miles = (n) => Math.round(n).toLocaleString("es-ES", { useGrouping: "always" });
const euros = (n) => (n == null ? "Consultar" : miles(n) + " €");
const kms = (n) => (n == null ? null : miles(n) + " km");
const nombre = (c) => `${c.marca} ${c.modelo}`;
const esc = (s) => String(s).replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
const wa = (t) => `https://wa.me/34618300448?text=${encodeURIComponent(t)}`;
const LEMA = "Cada coche pasa por nuestro taller antes de llegar a tus manos. Por eso lo entregamos con garantía y en cualquier isla de Canarias.";
const FAQ = [
  ["¿Qué garantía tienen los coches?", "Cada vehículo se entrega con 12 o 24 meses de garantía. La ficha de cada coche indica cuál le corresponde."],
  ["¿Entregáis en otras islas?", "Sí. La entrega es gratuita en todas las Islas Canarias."],
  ["¿Puedo financiar la compra?", "Sí, con plazos de hasta 8 años. Nos encargamos de los trámites y te preparamos una simulación sin compromiso."],
  ["¿Puedo probar el coche antes de decidir?", "Sí, puedes probarlo sin compromiso. Estamos en Camino La Piconera, 1, en San Miguel de Geneto (La Laguna), de lunes a viernes de 9:00 a 19:00."],
  ["¿Quién revisa los vehículos?", "Todos pasan por nuestro taller propio, Talleres Juan Cruz, con más de 60 años de experiencia."],
  ["¿Aceptáis mi coche actual como parte del pago?", ""],
  ["¿Puedo reservar un coche que sale como «Próximamente»?", ""],
  ["¿Qué documentación necesito para comprar o financiar?", ""],
];
const VACIO = { marca: "", categoria: "", max: "", combustible: "", cambio: "", kmMax: "", orden: "recientes" };
let F = { ...VACIO };
const app = document.getElementById("app");

const opciones = (lista, sel, primera) =>
  `<option value="">${primera}</option>` + lista.map(([v, t]) => `<option value="${esc(v)}"${String(sel) === String(v) ? " selected" : ""}>${esc(t)}</option>`).join("");
const PRECIOS = [10000, 15000, 20000, 30000, 40000, 50000].map((p) => [p, euros(p)]);
const MARCAS = [...new Set(COCHES.map((c) => c.marca))].sort().map((m) => [m, m]);

const datosLinea = (c) => `<ul class="tarjeta-datos">${[c.anio, kms(c.km), c.combustible, c.cambio].filter(Boolean).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
const tarjeta = (c, vt) => `
  <a href="#coche-${c.slug}" class="tarjeta" data-slug="${c.slug}"${vt ? ` style="view-transition-name:c-${COCHES.indexOf(c)}"` : ""}>
    <div class="tarjeta-foto"><img src="${c.fotos[0]}" alt="${esc(nombre(c))}" loading="lazy" onload="this.classList.add('ok')">${c.proximamente ? '<span class="sello">Próximamente</span>' : ""}</div>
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
  const busca = (k) => COCHES.find((c) => c.slug.includes(k));
  const fachada = busca("clase-g") || COCHES[0];
  const paradas = [["Más de 60 años de taller propio", "serie-3-330"], ["Hasta 24 meses de garantía", "xc90"], ["Entrega gratuita en todas las islas", "mini-cooper"], ["Financiación a tu medida, hasta 8 años", "audi-a6"]]
    .map(([f, k]) => [f, busca(k)]).filter(([, c]) => c);
  const recientes = COCHES.filter((c) => !c.proximamente && !c.categorias.includes("premium")).slice(0, 4);
  const premium = COCHES.filter((c) => c.categorias.includes("premium") && !c.proximamente);
  const fotoDe = { furgonetas: "opel-vivaro", oportunidades: "seat-arona" };
  const puertas = Object.keys(fotoDe).map((k) => {
    const l = COCHES.filter((c) => c.categorias.includes(k));
    return { k, n: l.length, desde: Math.min(...l.map((c) => c.precio ?? Infinity)), foto: (l.find((c) => c.slug.includes(fotoDe[k])) || l[0]).fotos[0] };
  });
  return `
  <section class="viaje" id="viaje" style="--n:${paradas.length + 1}">
    <div class="viaje-escena">
      <div class="v-capa" style="opacity:1"><img src="${fachada.fotos[0]}" alt="Fachada de Enrique Cruz Automóviles con un ${esc(nombre(fachada))}" style="object-position:38% 50%;transform-origin:55% 30%"></div>
      ${paradas.map(([, c]) => `<div class="v-capa"><img src="${c.fotos[0]}" alt="${esc(nombre(c))}"></div>`).join("")}
      <div class="v-velo"></div>
      <div class="v-hero" id="v-hero">
        <h1>Coches revisados en nuestro taller antes de salir a la venta</h1>
        <p>${COCHES.length} coches y furgonetas en La Laguna, con hasta 24 meses de garantía y entrega gratuita en todas las Islas Canarias.</p>
        <form class="buscador" id="buscador">
          <label>Marca<select name="marca">${opciones(MARCAS, "", "Todas")}</select></label>
          <label>Precio hasta<select name="max">${opciones(PRECIOS, "", "Sin límite")}</select></label>
          <button class="boton">Ver coches</button>
        </form>
      </div>
      ${paradas.map(([frase, c], i) => `
      <div class="v-parada" data-i="${i + 1}">
        <p class="v-frase">${frase}</p>
        <a href="#coche-${c.slug}" class="cartel" data-slug="${c.slug}"><span class="cartel-nombre">${esc(nombre(c))}</span><span class="cartel-datos">${c.anio}, ${kms(c.km)}</span><strong>${euros(c.precio)}</strong></a>
      </div>`).join("")}
      <div class="v-rail" aria-hidden="true">${[0, ...paradas].map(() => "<i></i>").join("")}</div>
      <div class="v-pista" id="v-pista" aria-hidden="true">Baja para entrar<i></i></div>
    </div>
  </section>
  <section class="ancho bloque">
    <div class="bloque-cab"><h2>Recién llegados</h2><a href="#coches" class="enlace">Ver los ${COCHES.length} coches</a></div>
    <div class="rejilla">${recientes.map(tarjeta).join("")}</div>
  </section>
  <section class="premium desfile" id="desfile"><div class="desfile-escena">
    <div class="ancho bloque-cab">
      <div><h2>Selección Premium</h2><p>Audi, BMW, Mercedes-Benz, Volvo y MINI con hasta 24 meses de garantía.</p></div>
      <div class="desfile-barra" aria-hidden="true"><i id="desfile-i"></i></div>
    </div>
    <div class="carrusel" id="carrusel" tabindex="0" aria-label="Coches Premium">
      ${premium.slice(0, 8).map((c) => `
      <a href="#coche-${c.slug}" class="tarjeta-premium" data-slug="${c.slug}">
        <img src="${c.fotos[0]}" alt="${esc(nombre(c))}" loading="lazy">
        <span class="tp-texto"><span class="tp-nombre"><b>${esc(c.marca)}</b> ${esc(c.modelo)}</span><span class="tp-datos">${[c.anio, kms(c.km), c.combustible].filter(Boolean).join(", ")}</span><strong>${euros(c.precio)}</strong></span>
      </a>`).join("")}
    </div>
    <div class="ancho"><a href="#premium" class="enlace">Ver toda la gama Premium</a></div>
  </div></section>
  <section class="ancho bloque">
    <h2>Busca por lo que necesitas</h2>
    <div class="puertas revela">${puertas.map((p) => `
      <a href="#${p.k}" class="puerta"><img src="${p.foto}" alt="" loading="lazy">
        <span class="puerta-texto"><strong>${CATS[p.k]}</strong><span>${p.n} vehículos, desde ${euros(p.desde)}</span></span></a>`).join("")}
    </div>
  </section>
  <section class="confianza"><div class="ancho">
    <p class="lema" id="lema" aria-label="${LEMA}">${LEMA.split(" ").map((w) => `<span aria-hidden="true">${w}</span>`).join(" ")}</p>
    <ul class="revela">
      <li><strong>Taller propio</strong>Todos los vehículos pasan por Talleres Juan Cruz antes de anunciarse.</li>
      <li><strong>Garantía de 12 o 24 meses</strong>Cada ficha indica la que corresponde a ese vehículo.</li>
      <li><strong>Entrega en toda Canarias</strong>Te llevamos el coche a tu isla sin coste.</li>
      <li><strong>Fotos reales</strong>Las fotos y los kilómetros son los del vehículo anunciado.</li>
    </ul>
  </div></section>
  <section class="ancho bloque faq">
    <h2 class="revela">Preguntas frecuentes</h2>
    <div class="faq-lista">${FAQ.map(([q, a]) => `
      <details class="revela"><summary>${q}</summary><div class="faq-r"><p>${a || '<span class="pendiente">Respuesta pendiente de confirmar con el concesionario.</span>'}</p></div></details>`).join("")}
    </div>
  </section>
  <section class="ancho bloque financia revela" id="sec-financiacion">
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
function resultado(animar) {
  if (animar && document.startViewTransition && !SIN_MOV.matches) return document.startViewTransition(() => resultado(false));
  const l = filtrados();
  const activos = Object.keys(VACIO).filter((k) => k !== "orden" && F[k]).length;
  const q = document.getElementById("quitar"); if (q) { q.hidden = !activos; q.textContent = `Quitar filtros (${activos})`; }
  document.getElementById("cuenta").textContent = l.length === 1 ? "1 coche" : `${l.length} coches`;
  document.getElementById("lista").innerHTML = l.length
    ? `<div class="rejilla">${l.map((c) => tarjeta(c, true)).join("")}</div>`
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
  const waCoche = wa(`Hola, he visto el ${nombre(c)}${c.anio ? ` de ${c.anio}` : ""} en vuestra web y quiero más información.`);
  const esPremium = c.categorias.includes("premium"), giro = c.fotos.slice(0, 6);
  const vuelta = esPremium && giro.length > 2 ? `
  <section class="vuelta" id="vuelta" style="--n:${giro.length}">
    <div class="vuelta-escena">
      ${giro.map((f, i) => `<div class="v-capa"${i ? "" : ' style="opacity:1"'}><img src="${f}" alt="${esc(nombre(c))}, foto ${i + 1}"></div>`).join("")}
      <div class="v-velo"></div>
      <div class="vuelta-texto">
        <p class="vuelta-nombre"><b>${esc(c.marca)}</b> ${esc(c.modelo)}</p>
        <strong>${euros(c.precio)}</strong>
        <a class="boton" target="_blank" rel="noreferrer" href="${waCoche}">Preguntar por WhatsApp</a>
      </div>
      <div class="v-rail" aria-hidden="true">${giro.map(() => "<i></i>").join("")}</div>
      <div class="v-pista" aria-hidden="true">Baja para rodearlo<i></i></div>
    </div>
  </section>` : "";
  return `${vuelta}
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
        <a class="boton ancho-total" id="wa-ficha" target="_blank" rel="noreferrer" href="${waCoche}">Preguntar por WhatsApp</a>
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
    ${parecidos.length ? `<section class="bloque"><h2>Otros coches parecidos</h2><div class="rejilla">${parecidos.map((x) => tarjeta(x)).join("")}</div></section>` : ""}
  </div>
  <div class="barra-movil" id="barra-movil"><div><span>${esc(nombre(c))}</span><strong>${euros(c.precio)}</strong></div><a class="boton" target="_blank" rel="noreferrer" href="${waCoche}">WhatsApp</a></div>
  <div class="visor" id="visor" role="dialog" aria-modal="true" aria-label="Fotos de ${esc(nombre(c))}" hidden>
    <div class="visor-pista" id="visor-pista">${c.fotos.map((f, i) => `<div><img data-src="${f}" alt="${esc(nombre(c))}, foto ${i + 1} de ${n}"></div>`).join("")}</div>
    <button class="visor-cerrar" data-cerrar aria-label="Cerrar fotos">×</button>
    ${n > 1 ? `<button class="flecha flecha-izq" data-visor="-1" aria-label="Foto anterior">‹</button><button class="flecha flecha-der" data-visor="1" aria-label="Foto siguiente">›</button>` : ""}
    <span class="contador" id="visor-contador"></span>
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

const SIN_MOV = matchMedia("(prefers-reduced-motion: reduce)");
let ultimaFicha = null, heroT = null, obs = null, cuentaAnim = null;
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
function viaje() {
  const el = document.getElementById("viaje"); if (!el || SIN_MOV.matches) return;
  const n = el.querySelectorAll(".v-capa").length, pos = avance(el) * n * 0.9999, [i, t] = capas(el, pos, 0.16);
  const h = document.getElementById("v-hero"), oh = i === 0 ? 1 - suave(t / 0.45) : 0;
  h.style.opacity = oh; h.style.transform = `translateY(${-(1 - oh) * 50}px)`; h.style.visibility = oh > 0.02 ? "visible" : "hidden";
  el.querySelectorAll(".v-parada").forEach((p) => {
    const k = +p.dataset.i, o = k === i ? Math.min(suave((t - 0.05) / 0.2), k === n - 1 ? 1 : 1 - suave((t - 0.68) / 0.2)) : 0;
    p.style.opacity = o; p.style.visibility = o > 0.02 ? "visible" : "hidden"; p.style.transform = `translateY(${(1 - o) * 36}px)`;
  });
  document.getElementById("v-pista").style.opacity = 1 - lim(pos * 3);
}
function vuelta() {
  const el = document.getElementById("vuelta"); if (!el || SIN_MOV.matches) return;
  const n = el.querySelectorAll(".v-capa").length, pos = avance(el) * n * 0.9999;
  capas(el, pos, 0.08);
  el.querySelector(".v-pista").style.opacity = 1 - lim(pos * 3);
}
function desfileMide() {
  const el = document.getElementById("desfile"), c = document.getElementById("carrusel"); if (!el || SIN_MOV.matches) return;
  el.style.height = `${innerHeight + Math.max(0, c.scrollWidth - c.clientWidth) * 0.7}px`;
}
function desfile() {
  const el = document.getElementById("desfile"), c = document.getElementById("carrusel"); if (!el || SIN_MOV.matches) return;
  const p = avance(el); c.scrollLeft = p * (c.scrollWidth - c.clientWidth);
  document.getElementById("desfile-i").style.transform = `scaleX(${p})`;
}
function alScroll() { lema(); viaje(); vuelta(); desfile(); }
window.addEventListener("resize", () => { desfileMide(); alScroll(); });
let lemaPend = false;
function lema() {
  const el = document.getElementById("lema"); if (!el) return;
  const w = el.children, r = el.getBoundingClientRect(), vh = innerHeight;
  // las palabras se encienden mientras el párrafo cruza del 85 % al 35 % de la pantalla
  const k = SIN_MOV.matches ? 1 : Math.max(0, Math.min(1, (vh * 0.85 - r.top) / (vh * 0.5 + r.height * 0.6)));
  const n = Math.round(k * w.length);
  for (let i = 0; i < w.length; i++) w[i].classList.toggle("on", i < n);
}
window.addEventListener("scroll", () => { if (lemaPend) return; lemaPend = true; requestAnimationFrame(() => { lemaPend = false; alScroll(); }); }, { passive: true });
function navega() {
  const hacer = () => { pinta(conserva); conserva = false; };
  if (document.startViewTransition && !SIN_MOV.matches) document.startViewTransition(hacer); else hacer();
}
function pinta(conservaFiltros) {
  const h = (location.hash || "#inicio").slice(1);
  let cuerpo, ancla = null;
  if (h.startsWith("coche-")) {
    const c = COCHES.find((x) => x.slug === h.slice(6));
    cuerpo = c ? ficha(c) : `<div class="ancho catalogo"><div class="vacio"><p>Ese coche ya no está disponible.</p><a class="boton" href="#coches">Ver todos los coches</a></div></div>`;
  } else if (h === "coches" || CATS[h]) {
    if (!conservaFiltros && !ultimaFicha) F = { ...VACIO, orden: F.orden };  // al volver de una ficha se conservan los filtros
    F.categoria = CATS[h] ? h : "";
    cuerpo = catalogo();
  } else { cuerpo = inicio(); if (h === "financiacion") ancla = "sec-financiacion"; if (h === "contacto") ancla = "pie-contacto"; }
  app.innerHTML = cabecera() + `<main>${cuerpo}</main>` + pie();
  document.body.style.overflow = "";
  if (document.getElementById("lista")) resultado();
  // la foto de la tarjeta y la galería de la ficha comparten nombre para que una se convierta en la otra
  if (h.startsWith("coche-")) ultimaFicha = h.slice(6);
  else if (ultimaFicha) { const im = document.querySelector(`[data-slug="${ultimaFicha}"] img`); if (im) im.style.viewTransitionName = "foto"; ultimaFicha = null; }
  const cFicha = h.startsWith("coche-") && COCHES.find((x) => x.slug === h.slice(6));
  document.body.classList.toggle("oscuro", h === "premium" || !!(cFicha && cFicha.categorias.includes("premium")));
  document.body.classList.toggle("con-vuelta", !!document.getElementById("vuelta"));
  revelar(); desfileMide(); alScroll();
  document.querySelectorAll("#carrusel img").forEach((im) => im.addEventListener("load", desfileMide, { once: true }));
  if (obs) obs.disconnect();
  const waB = document.getElementById("wa-ficha"), bm = document.getElementById("barra-movil");
  if (waB && bm && "IntersectionObserver" in window) { obs = new IntersectionObserver(([e]) => bm.classList.toggle("visible", !e.isIntersecting && e.boundingClientRect.top < 0)); obs.observe(waB); }
  calcula();
  const p = document.getElementById("pista"); if (p) p.addEventListener("scroll", marcaFoto, { passive: true });
  const a = ancla && document.getElementById(ancla);
  if (a) a.scrollIntoView(); else window.scrollTo({ top: 0, behavior: "instant" });
}

let conserva = false;
window.addEventListener("hashchange", navega);
window.addEventListener("scroll", () => document.body.classList.toggle("bajado", scrollY > 60), { passive: true });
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
  if (e.target.closest("#filtros") || e.target.id === "orden") { F[e.target.name] = e.target.value; resultado(true); }
  if (e.target.closest("#calc")) calcula();
});
document.addEventListener("input", (e) => { if (e.target.closest("#calc")) calcula(); });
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
  const i = visorActual(); v.hidden = true; document.body.style.overflow = "";
  const p = document.getElementById("pista"); p.scrollTo({ left: i * p.clientWidth, behavior: "auto" }); document.getElementById("galeria").focus();
}
document.addEventListener("scroll", (e) => { if (e.target.id === "visor-pista") visorMarca(); }, true);
document.addEventListener("click", (e) => {
  const enlace = e.target.closest("a[data-slug]");
  if (enlace) { document.querySelectorAll("[data-slug] img").forEach((im) => (im.style.viewTransitionName = "")); const im = enlace.querySelector("img"); if (im) im.style.viewTransitionName = "foto"; }
  if (e.target.closest("#pista") && e.target.tagName === "IMG") return visorAbrir(fotoActual());
  const u = e.target.closest("[data-hero],[data-carrusel],[data-visor],[data-cerrar]");
  if (u) {
    if (u.dataset.hero) heroIr(+u.dataset.hero);
    else if (u.dataset.carrusel) { const c = document.getElementById("carrusel"); c.scrollBy({ left: +u.dataset.carrusel * c.clientWidth * 0.8, behavior: SIN_MOV.matches ? "auto" : "smooth" }); }
    else if (u.dataset.visor) visorIr(visorActual() + +u.dataset.visor);
    else visorCerrar();
    return;
  }
  const t = e.target.closest("[data-quitar],[data-ir],[data-foto],nav a,a.logo"); if (!t) return;
  if (t.matches("[data-quitar]")) { const cat = F.categoria; F = { ...VACIO, orden: F.orden, categoria: cat }; pintaFiltros(); }
  else if (t.dataset.ir) irFoto(fotoActual() + +t.dataset.ir);
  else if (t.dataset.foto) irFoto(+t.dataset.foto);
  else if (t.getAttribute("href") === location.hash) { e.preventDefault(); document.body.classList.add("entra"); setTimeout(() => document.body.classList.remove("entra"), 2000);
pinta(); }
});
function pintaFiltros() { document.querySelectorAll("#filtros select").forEach((s) => (s.value = F[s.name])); resultado(true); }
// Las tarjetas enseñan más fotos al pasar el ratón
let ciclo = null;
function cicloFin() {
  if (!ciclo) return; clearInterval(ciclo.t);
  ciclo.base.src = ciclo.fotos[0]; ciclo.sobre.remove(); ciclo.tiras.remove(); ciclo = null;
}
document.addEventListener("mouseover", (e) => {
  const caja = e.target.closest && e.target.closest(".tarjeta-foto");
  if (ciclo && ciclo.caja !== caja) cicloFin();
  if (!caja || ciclo || !matchMedia("(hover: hover)").matches) return;
  const c = COCHES.find((x) => x.slug === caja.closest("[data-slug]").dataset.slug), fotos = c.fotos.slice(0, 5);
  if (fotos.length < 2) return;
  const base = caja.querySelector("img"), sobre = document.createElement("img"), tiras = document.createElement("span");
  sobre.className = "sobre"; sobre.alt = ""; tiras.className = "tiras"; tiras.innerHTML = fotos.map((_, i) => `<i${i ? "" : ' class="on"'}></i>`).join("");
  caja.append(sobre, tiras);
  let i = 0;
  const paso = () => {
    i = (i + 1) % fotos.length; const pre = new Image();
    pre.onload = () => { if (!ciclo || ciclo.caja !== caja) return; sobre.src = fotos[i]; sobre.style.opacity = 1;
      [...tiras.children].forEach((x, n) => x.classList.toggle("on", n === i));
      setTimeout(() => { if (ciclo && ciclo.caja === caja) { base.src = fotos[i]; sobre.style.opacity = 0; } }, 380); };
    pre.src = fotos[i];
  };
  ciclo = { caja, base, sobre, tiras, fotos, t: setInterval(paso, 1300) }; setTimeout(() => ciclo && ciclo.caja === caja && i === 0 && paso(), 350);
});
document.addEventListener("keydown", (e) => {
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
pinta();
