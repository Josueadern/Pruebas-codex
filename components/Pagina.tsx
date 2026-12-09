import type { Metadata } from "next";
import { prepara, pagina } from "@/lib/web";
import { cargaDatos } from "@/lib/datos";
import { NOMBRE, PUBLICA, SITIO, type Coche } from "@/lib/tipos";
import Arranque from "./Arranque";

export async function monta(ruta: string) { const datos = await cargaDatos(); prepara(datos); return { datos, ...(pagina(ruta) as { html: string; titulo: string; descripcion: string; coche: Coche | null; falta: boolean }) }; }

export async function metadatos(ruta: string): Promise<Metadata> {
  const p = await monta(ruta), foto = p.coche?.fotos[0] || "/concesionario.jpg";
  return {
    title: p.titulo || { absolute: `${NOMBRE}: coches de ocasión con garantía en Tenerife` }, description: p.descripcion || undefined,
    alternates: { canonical: "/" + ruta }, ...((!PUBLICA || ruta === "favoritos" || p.falta) && { robots: { index: false, follow: PUBLICA } }),
    openGraph: { title: p.titulo || NOMBRE, description: p.descripcion || undefined, url: "/" + ruta, siteName: NOMBRE, locale: "es_ES", type: "website", images: [foto] },
  };
}

const LD = (o: object) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(o).replace(/</g, "\\u003c") }} />;
const NEGOCIO = {
  "@type": "AutoDealer", "@id": SITIO + "/#negocio", name: NOMBRE, url: SITIO, telephone: "+34618300448", email: "enriquecruzautomoviles@gmail.com", image: SITIO + "/concesionario.jpg",
  address: { "@type": "PostalAddress", streetAddress: "Camino La Piconera, 1", addressLocality: "San Cristóbal de La Laguna", addressRegion: "Santa Cruz de Tenerife", postalCode: "38296", addressCountry: "ES" },
  openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "19:00" },
};
const abs = (u: string) => (u.startsWith("http") ? u : SITIO + u);
function datosCoche(c: Coche) {
  return {
    "@context": "https://schema.org", "@type": "Car", name: `${c.marca} ${c.modelo}`, brand: { "@type": "Brand", name: c.marca }, model: c.modelo, image: c.fotos.slice(0, 6).map(abs), url: `${SITIO}/coches/${c.slug}`,
    itemCondition: "https://schema.org/UsedCondition", ...(c.anio && { vehicleModelDate: String(c.anio) }), ...(c.km != null && { mileageFromOdometer: { "@type": "QuantitativeValue", value: c.km, unitCode: "KMT" } }),
    ...(c.combustible && { fuelType: c.combustible }), ...(c.cambio && { vehicleTransmission: c.cambio }), ...(c.color && { color: c.color }), ...(c.plazas && { vehicleSeatingCapacity: c.plazas }), ...(c.puertas && { numberOfDoors: c.puertas }),
    ...(c.precio && { offers: { "@type": "Offer", price: c.precio, priceCurrency: "EUR", seller: { "@id": SITIO + "/#negocio" },
      availability: c.estado === "vendido" ? "https://schema.org/SoldOut" : c.estado === "proximamente" ? "https://schema.org/PreOrder" : "https://schema.org/InStock" } }),
  };
}

export default async function Pagina({ ruta }: { ruta: string }) {
  const p = await monta(ruta);
  return (
    <>
      <div id="app" dangerouslySetInnerHTML={{ __html: p.html }} />
      {ruta === "" && LD({ "@context": "https://schema.org", ...NEGOCIO })}
      {p.coche && LD(datosCoche(p.coche))}
      <Arranque ruta={ruta} datos={p.datos} />
    </>
  );
}
