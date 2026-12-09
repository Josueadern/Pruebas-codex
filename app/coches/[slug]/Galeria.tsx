"use client";
import { useState } from "react";

export default function Galeria({ fotos, alt }: { fotos: string[]; alt: string }) {
  const [i, setI] = useState(0);
  const ir = (n: number) => setI((n + fotos.length) % fotos.length);
  return (
    <div className="galeria" onKeyDown={(e) => { if (e.key === "ArrowRight") ir(i + 1); if (e.key === "ArrowLeft") ir(i - 1); }}>
      <div className="galeria-principal">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={fotos[i]} alt={`${alt}, foto ${i + 1} de ${fotos.length}`} />
        {fotos.length > 1 && (
          <>
            <button className="flecha flecha-izq" onClick={() => ir(i - 1)} aria-label="Foto anterior">‹</button>
            <button className="flecha flecha-der" onClick={() => ir(i + 1)} aria-label="Foto siguiente">›</button>
            <span className="contador">{i + 1} de {fotos.length}</span>
          </>
        )}
      </div>
      {fotos.length > 1 && (
        <div className="miniaturas">
          {fotos.map((f, n) => (
            <button key={f} onClick={() => setI(n)} aria-label={`Ver foto ${n + 1}`} aria-pressed={n === i}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={f} alt="" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
