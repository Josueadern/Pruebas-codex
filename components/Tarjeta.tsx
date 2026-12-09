import Link from "next/link";
import { Coche, euros, kms } from "@/lib/coches";

export default function Tarjeta({ c }: { c: Coche }) {
  const datos = [c.anio, kms(c.km), c.combustible, c.cambio].filter(Boolean);
  return (
    <Link href={`/coches/${c.slug}`} className="tarjeta">
      <div className="tarjeta-foto">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={c.fotos[0]} alt={`${c.marca} ${c.modelo}`} loading="lazy" />
        {c.proximamente && <span className="sello">Próximamente</span>}
      </div>
      <div className="tarjeta-cuerpo">
        <h3><span>{c.marca}</span> {c.modelo}</h3>
        <ul className="tarjeta-datos">{datos.map((d) => <li key={String(d)}>{d}</li>)}</ul>
        <div className="tarjeta-pie">
          <strong className="precio">{euros(c.precio)}</strong>
          {c.garantiaMeses && <span className="garantia">{c.garantiaMeses} meses de garantía</span>}
        </div>
      </div>
    </Link>
  );
}
