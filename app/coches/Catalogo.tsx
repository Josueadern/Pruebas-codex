"use client";
import { useEffect, useMemo, useState } from "react";
import Tarjeta from "@/components/Tarjeta";
import { CATEGORIAS, type Coche, euros, miles } from "@/lib/coches";

type Filtros = { marca: string; categoria: string; max: string; combustible: string; cambio: string; kmMax: string; orden: string };
const VACIO: Filtros = { marca: "", categoria: "", max: "", combustible: "", cambio: "", kmMax: "", orden: "recientes" };

export default function Catalogo({ coches, inicial }: { coches: Coche[]; inicial: Partial<Filtros> }) {
  const [f, setF] = useState<Filtros>({ ...VACIO, ...inicial });
  useEffect(() => setF({ ...VACIO, ...inicial }), [inicial.marca, inicial.categoria, inicial.max]); // eslint-disable-line
  const pon = (k: keyof Filtros) => (e: React.ChangeEvent<HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });

  const marcas = useMemo(() => [...new Set(coches.map((c) => c.marca))].sort(), [coches]);
  const combustibles = useMemo(() => [...new Set(coches.map((c) => c.combustible).filter(Boolean))].sort() as string[], [coches]);

  const lista = useMemo(() => {
    const r = coches.filter((c) =>
      (!f.marca || c.marca === f.marca) &&
      (!f.categoria || c.categorias.includes(f.categoria)) &&
      (!f.max || (c.precio ?? Infinity) <= +f.max) &&
      (!f.combustible || c.combustible === f.combustible) &&
      (!f.cambio || c.cambio === f.cambio) &&
      (!f.kmMax || (c.km ?? Infinity) <= +f.kmMax));
    const por: Record<string, (a: Coche, b: Coche) => number> = {
      recientes: (a, b) => b.fecha.localeCompare(a.fecha),
      barato: (a, b) => (a.precio ?? Infinity) - (b.precio ?? Infinity),
      caro: (a, b) => (b.precio ?? 0) - (a.precio ?? 0),
      km: (a, b) => (a.km ?? Infinity) - (b.km ?? Infinity),
      nuevo: (a, b) => (b.anio ?? 0) - (a.anio ?? 0),
    };
    return [...r].sort(por[f.orden]);
  }, [coches, f]);

  const activos = (Object.keys(VACIO) as (keyof Filtros)[]).filter((k) => k !== "orden" && f[k]).length;

  return (
    <div className="ancho catalogo">
      <div className="catalogo-cab">
        <h1>{f.categoria ? CATEGORIAS[f.categoria] : "Todos los coches"}</h1>
        <div className="pestanas" role="group" aria-label="Tipo de vehículo">
          <button aria-pressed={!f.categoria} onClick={() => setF({ ...f, categoria: "" })}>Todos</button>
          {Object.entries(CATEGORIAS).map(([k, v]) => (
            <button key={k} aria-pressed={f.categoria === k} onClick={() => setF({ ...f, categoria: k })}>{v}</button>
          ))}
        </div>
      </div>
      <div className="catalogo-cuerpo">
        <aside className="filtros" aria-label="Filtros">
          <label>Marca
            <select value={f.marca} onChange={pon("marca")}><option value="">Todas</option>{marcas.map((m) => <option key={m}>{m}</option>)}</select>
          </label>
          <label>Precio hasta
            <select value={f.max} onChange={pon("max")}><option value="">Sin límite</option>
              {[10000, 15000, 20000, 30000, 40000, 50000].map((p) => <option key={p} value={p}>{euros(p)}</option>)}</select>
          </label>
          <label>Kilómetros hasta
            <select value={f.kmMax} onChange={pon("kmMax")}><option value="">Sin límite</option>
              {[25000, 50000, 75000, 100000, 150000].map((k) => <option key={k} value={k}>{miles(k)} km</option>)}</select>
          </label>
          <label>Combustible
            <select value={f.combustible} onChange={pon("combustible")}><option value="">Todos</option>{combustibles.map((m) => <option key={m}>{m}</option>)}</select>
          </label>
          <label>Cambio
            <select value={f.cambio} onChange={pon("cambio")}><option value="">Todos</option><option>Manual</option><option>Automático</option></select>
          </label>
          {activos > 0 && <button className="quitar" onClick={() => setF({ ...VACIO, orden: f.orden })}>Quitar filtros ({activos})</button>}
        </aside>
        <div>
          <div className="resultado-cab">
            <p aria-live="polite">{lista.length === 1 ? "1 coche" : `${lista.length} coches`}</p>
            <label className="orden">Ordenar por
              <select value={f.orden} onChange={pon("orden")}>
                <option value="recientes">Más recientes</option>
                <option value="barato">Precio, de menor a mayor</option>
                <option value="caro">Precio, de mayor a menor</option>
                <option value="km">Menos kilómetros</option>
                <option value="nuevo">Año más reciente</option>
              </select>
            </label>
          </div>
          {lista.length ? (
            <div className="rejilla">{lista.map((c) => <Tarjeta key={c.slug} c={c} />)}</div>
          ) : (
            <div className="vacio">
              <p>Ningún coche cumple todos esos filtros ahora mismo.</p>
              <button className="boton" onClick={() => setF({ ...VACIO, orden: f.orden })}>Quitar filtros</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
