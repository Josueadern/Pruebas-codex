import Link from "next/link";
import { notFound } from "next/navigation";
import Tarjeta from "@/components/Tarjeta";
import Galeria from "./Galeria";
import Calculadora from "./Calculadora";
import Interes from "./Interes";
import { CATEGORIAS, TELEFONO, TELEFONO_TEL, coches, euros, kms, miles, nombre, whatsappCoche } from "@/lib/coches";

export function generateStaticParams() {
  return coches.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = coches.find((x) => x.slug === slug);
  return c ? { title: `${nombre(c)} por ${euros(c.precio)} | Enrique Cruz Automóviles` } : {};
}

export default async function Ficha({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = coches.find((x) => x.slug === slug);
  if (!c) notFound();

  const cat = c.categorias[0];
  const datos: [string, string | number | null][] = [
    ["Año", c.anio], ["Kilómetros", kms(c.km)], ["Combustible", c.combustible], ["Cambio", c.cambio],
    ["Potencia", c.potencia && `${c.potencia} CV`], ["Cilindrada", c.cilindrada && `${miles(c.cilindrada)} cc`],
    ["Caja de cambios", c.caja], ["Tracción", c.traccion], ["Color", c.color],
    ["Puertas", c.puertas], ["Plazas", c.plazas], ["Garantía", c.garantiaMeses && `${c.garantiaMeses} meses`],
  ];
  const parecidos = coches
    .filter((x) => x.slug !== c.slug && (cat ? x.categorias.includes(cat) : true))
    .sort((a, b) => Math.abs((a.precio ?? 0) - (c.precio ?? 0)) - Math.abs((b.precio ?? 0) - (c.precio ?? 0)))
    .slice(0, 3);

  return (
    <div className="ancho ficha">
      <nav className="migas" aria-label="Estás en">
        <Link href="/coches">Todos los coches</Link>
        {cat && <Link href={`/coches?categoria=${cat}`}>{CATEGORIAS[cat]}</Link>}
        <span aria-current="page">{nombre(c)}</span>
      </nav>

      <div className="ficha-cuerpo">
        <div className="ficha-izq">
          <Galeria fotos={c.fotos} alt={nombre(c)} />

          <section>
            <h2>Características</h2>
            <dl className="tabla">
              {datos.filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
            <p className="nota">Las fotos, el modelo y los kilómetros corresponden al vehículo anunciado, salvo error tipográfico.</p>
          </section>

          {c.precio && <Calculadora precio={c.precio} />}
        </div>

        <aside className="ficha-der">
          {c.proximamente && <span className="sello sello-fijo">Próximamente</span>}
          <h1><span>{c.marca}</span> {c.modelo}</h1>
          <ul className="tarjeta-datos">
            {[c.anio, kms(c.km), c.combustible, c.cambio].filter(Boolean).map((d) => <li key={String(d)}>{d}</li>)}
          </ul>
          <div className="cartel cartel-ficha">
            <span className="cartel-nombre">Precio al contado o financiado</span>
            <strong>{euros(c.precio)}</strong>
          </div>
          <a className="boton ancho-total" href={whatsappCoche(c)}>Preguntar por WhatsApp</a>
          <a className="boton boton-2 ancho-total" href={`tel:${TELEFONO_TEL}`}>Llamar al {TELEFONO}</a>
          <ul className="incluye">
            {c.garantiaMeses && <li>{c.garantiaMeses} meses de garantía</li>}
            <li>Revisado en Talleres Juan Cruz</li>
            <li>Entrega gratuita en toda Canarias</li>
            <li>Puedes probarlo sin compromiso</li>
          </ul>
          <Interes coche={nombre(c)} />
        </aside>
      </div>

      {parecidos.length > 0 && (
        <section className="bloque">
          <h2>Otros coches parecidos</h2>
          <div className="rejilla">{parecidos.map((x) => <Tarjeta key={x.slug} c={x} />)}</div>
        </section>
      )}
    </div>
  );
}
