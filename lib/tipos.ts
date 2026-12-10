import { CLIENTE } from "@/cliente/config";
export type Estado = "disponible" | "proximamente" | "reservado" | "vendido";
export type Coche = {
  slug: string; slugAntiguo?: string; marca: string; modelo: string; fecha: string; categorias: string[]; tipo: string; estado: Estado; destacado?: boolean;
  precio: number | null; anio: number | null; km: number | null; color: string | null; cambio: string | null; combustible: string | null;
  potencia: number | null; cilindrada: number | null; traccion: string | null; caja: string | null; puertas: number | null; plazas: number | null;
  garantiaMeses: number | null; fotos: string[];
};
export type Datos = { coches: Coche[]; tin: number };
// Mientras no se indique la dirección definitiva (variable NEXT_PUBLIC_SITE_URL), la web está «en pruebas»:
// se puede visitar, pero se pide a Google que no la indexe para que no compita con la web antigua.
export const PUBLICA = !!process.env.NEXT_PUBLIC_SITE_URL;
export const SITIO = (process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL : "http://localhost:3000")).replace(/\/$/, "");
export const NOMBRE: string = CLIENTE.nombre;
