import Catalogo from "./Catalogo";
import { coches } from "@/lib/coches";

export const metadata = { title: "Coches en venta | Enrique Cruz Automóviles" };

export default async function Pagina({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const q = await searchParams;
  return <Catalogo coches={coches} inicial={{ marca: q.marca ?? "", categoria: q.categoria ?? "", max: q.max ?? "" }} />;
}
