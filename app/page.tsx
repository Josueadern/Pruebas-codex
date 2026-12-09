import Link from "next/link";
import Tarjeta from "@/components/Tarjeta";
import { CATEGORIAS, coches, euros, kms, nombre, whatsapp } from "@/lib/coches";

export default function Inicio() {
  const marcas = [...new Set(coches.map((c) => c.marca))].sort();
  const portada = coches.find((c) => c.slug.includes("clase-g")) ?? coches[0];
  const recientes = coches.filter((c) => !c.proximamente).slice(0, 8);
  const puertas = Object.keys(CATEGORIAS).map((k) => {
    const lista = coches.filter((c) => c.categorias.includes(k));
    const desde = Math.min(...lista.map((c) => c.precio ?? Infinity));
    const foto = { premium: "serie-3-330", furgonetas: "opel-vivaro", oportunidades: "seat-arona" }[k]!;
    return { k, n: lista.length, desde, foto: (lista.find((c) => c.slug.includes(foto)) ?? lista[0]).fotos[0] };
  });

  return (
    <>
      <section className="portada">
        <div className="portada-texto">
          <h1>Coches revisados en nuestro taller antes de salir a la venta</h1>
          <p>{coches.length} coches y furgonetas en La Laguna, con hasta 24 meses de garantía y entrega gratuita en todas las Islas Canarias.</p>
          <form action="/coches" className="buscador">
            <label>Marca
              <select name="marca" defaultValue="">
                <option value="">Todas</option>
                {marcas.map((m) => <option key={m}>{m}</option>)}
              </select>
            </label>
            <label>Precio hasta
              <select name="max" defaultValue="">
                <option value="">Sin límite</option>
                {[10000, 15000, 20000, 30000, 40000, 50000].map((p) => <option key={p} value={p}>{euros(p)}</option>)}
              </select>
            </label>
            <button className="boton">Ver coches</button>
          </form>
        </div>
        <Link href={`/coches/${portada.slug}`} className="portada-foto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={portada.fotos[0]} alt={`${nombre(portada)} delante del concesionario`} />
          <span className="cartel">
            <span className="cartel-nombre">{nombre(portada)}</span>
            <span className="cartel-datos">{portada.anio}, {kms(portada.km)}</span>
            <strong>{euros(portada.precio)}</strong>
          </span>
        </Link>
      </section>

      <section className="ancho bloque">
        <div className="bloque-cab">
          <h2>Recién llegados</h2>
          <Link href="/coches" className="enlace">Ver los {coches.length} coches</Link>
        </div>
        <div className="rejilla">{recientes.map((c) => <Tarjeta key={c.slug} c={c} />)}</div>
      </section>

      <section className="ancho bloque">
        <h2>Busca por lo que necesitas</h2>
        <div className="puertas">
          {puertas.map((p) => (
            <Link key={p.k} href={`/coches?categoria=${p.k}`} className="puerta">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.foto} alt="" loading="lazy" />
              <span className="puerta-texto">
                <strong>{CATEGORIAS[p.k]}</strong>
                <span>{p.n} vehículos, desde {euros(p.desde)}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="confianza">
        <div className="ancho confianza-in">
          <h2>Detrás de cada coche hay un taller con más de 60 años</h2>
          <ul>
            <li><strong>Taller propio</strong>Todos los vehículos pasan por Talleres Juan Cruz antes de anunciarse.</li>
            <li><strong>Garantía de 12 o 24 meses</strong>Cada ficha indica la que corresponde a ese vehículo.</li>
            <li><strong>Entrega en toda Canarias</strong>Te llevamos el coche a tu isla sin coste.</li>
            <li><strong>Fotos reales</strong>Las fotos y los kilómetros son los del vehículo anunciado.</li>
          </ul>
        </div>
      </section>

      <section className="ancho bloque financia" id="financiacion">
        <div>
          <h2>Financiación a hasta 8 años</h2>
          <p>Nos encargamos de todos los trámites. Dinos qué coche te interesa y te preparamos una simulación sin compromiso.</p>
        </div>
        <div className="financia-acciones">
          <a className="boton" href={whatsapp("Hola, quiero una simulación de financiación.")}>Pedir simulación por WhatsApp</a>
          <Link className="boton boton-2" href="/coches">Elegir coche primero</Link>
        </div>
      </section>
    </>
  );
}
