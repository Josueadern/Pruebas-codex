"use client";
import { useState } from "react";
import { cuota, euros, miles } from "@/lib/coches";

export default function Calculadora({ precio }: { precio: number }) {
  const [entrada, setEntrada] = useState(Math.round((precio * 0.2) / 500) * 500);
  const [meses, setMeses] = useState(72);
  const [tin, setTin] = useState(8.99);
  const mensual = cuota(precio - entrada, meses, tin);
  return (
    <section className="calc">
      <h2>Calcula tu cuota</h2>
      <div className="calc-cuerpo">
        <div className="calc-campos">
          <label>Entrada: <b>{euros(entrada)}</b>
            <input type="range" min={0} max={Math.floor((precio * 0.8) / 500) * 500} step={500} value={entrada} onChange={(e) => setEntrada(+e.target.value)} />
          </label>
          <label>Plazo
            <select value={meses} onChange={(e) => setMeses(+e.target.value)}>
              {[24, 36, 48, 60, 72, 84, 96].map((m) => <option key={m} value={m}>{m} meses ({m / 12} años)</option>)}
            </select>
          </label>
          <label>Interés anual de ejemplo (%)
            <input type="number" min={0} max={20} step={0.01} value={tin} onChange={(e) => setTin(+e.target.value || 0)} />
          </label>
        </div>
        <div className="calc-resultado" aria-live="polite">
          <span>Cuota aproximada</span>
          <strong>{miles(mensual)} € al mes</strong>
          <span>Financias {euros(precio - entrada)} en {meses} meses</span>
        </div>
      </div>
      <p className="nota">Cálculo orientativo con un interés de ejemplo. La cuota real depende de la financiera y te la confirmamos sin compromiso.</p>
    </section>
  );
}
