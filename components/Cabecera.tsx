import Link from "next/link";
import { LOGO, TELEFONO, TELEFONO_TEL } from "@/lib/coches";

export default function Cabecera() {
  return (
    <header>
      <div className="rotulo">
        <div className="ancho rotulo-in">
          <a href={`tel:${TELEFONO_TEL}`} className="rotulo-tel">{TELEFONO}</a>
          <span>Lunes a viernes, de 9:00 a 19:00</span>
        </div>
      </div>
      <div className="barra">
        <div className="ancho barra-in">
          <Link href="/" className="logo" aria-label="Enrique Cruz Automóviles, inicio">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={LOGO} alt="Enrique Cruz Automóviles" width={300} height={118} />
          </Link>
          <nav aria-label="Principal">
            <Link href="/coches">Todos los coches</Link>
            <Link href="/coches?categoria=premium">Premium</Link>
            <Link href="/coches?categoria=furgonetas">Furgonetas</Link>
            <Link href="/#financiacion">Financiación</Link>
            <Link href="/#contacto">Dónde estamos</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
