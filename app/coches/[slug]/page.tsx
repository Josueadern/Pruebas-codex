import { notFound } from "next/navigation";
import Pagina, { metadatos, monta } from "@/components/Pagina";
import { cargaDatos } from "@/lib/datos";
export const revalidate = 300;
type P = { params: Promise<{ slug: string }> };
export async function generateStaticParams() { return (await cargaDatos()).coches.map((c) => ({ slug: c.slug })); }
export async function generateMetadata({ params }: P) { return metadatos("coches/" + (await params).slug); }
export default async function Ficha({ params }: P) {
  const ruta = "coches/" + (await params).slug;
  if ((await monta(ruta)).falta) notFound();
  return <Pagina ruta={ruta} />;
}
