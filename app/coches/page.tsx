import Pagina, { metadatos } from "@/components/Pagina";
export const revalidate = 300;
export const generateMetadata = () => metadatos("coches");
export default function Coches() { return <Pagina ruta="coches" />; }
