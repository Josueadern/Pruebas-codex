import Pagina, { metadatos } from "@/components/Pagina";
export const revalidate = 300;
export const dynamicParams = false;
type P = { params: Promise<{ seccion: string }> };
export function generateStaticParams() { return ["premium", "furgonetas", "oportunidades", "favoritos", "aviso-legal", "privacidad", "cookies"].map((seccion) => ({ seccion })); }
export async function generateMetadata({ params }: P) { return metadatos((await params).seccion); }
export default async function Seccion({ params }: P) { return <Pagina ruta={(await params).seccion} />; }
