export type Estado = "disponible" | "proximamente" | "reservado" | "vendido";
export type Coche = {
  slug: string; slugAntiguo?: string; marca: string; modelo: string; fecha: string; categorias: string[]; tipo: string; estado: Estado; destacado?: boolean;
  precio: number | null; anio: number | null; km: number | null; color: string | null; cambio: string | null; combustible: string | null;
  potencia: number | null; cilindrada: number | null; traccion: string | null; caja: string | null; puertas: number | null; plazas: number | null;
  garantiaMeses: number | null; fotos: string[];
};
export type Datos = { coches: Coche[]; tin: number };
export const SITIO = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.enriquecruzautomoviles.com").replace(/\/$/, "");
export const NOMBRE = "Enrique Cruz Automóviles";
