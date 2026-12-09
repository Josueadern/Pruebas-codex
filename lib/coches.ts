import datos from "@/data/coches.json";

export type Coche = {
  slug: string; marca: string; modelo: string; fecha: string; categorias: string[];
  proximamente: boolean; precio: number | null; anio: number | null; km: number | null;
  color: string | null; cambio: string | null; combustible: string | null; potencia: number | null;
  cilindrada: number | null; traccion: string | null; caja: string | null; puertas: number | null;
  plazas: number | null; garantiaMeses: number | null; fotos: string[];
};

export const coches = datos as Coche[];

export const TELEFONO = "618 300 448";
export const TELEFONO_TEL = "+34618300448";
export const LOGO = "https://enriquecruzautomoviles.com/wp-content/uploads/2021/06/cropped-logo_cabecera_1_2-2.jpg";

export const CATEGORIAS: Record<string, string> = {
  premium: "Premium", furgonetas: "Furgonetas", oportunidades: "Oportunidades",
};

export const miles = (n: number) => Math.round(n).toLocaleString("es-ES", { useGrouping: "always" } as Intl.NumberFormatOptions);
export const euros = (n: number | null) =>
  n == null ? "Consultar" : miles(n) + " €";
export const kms = (n: number | null) => (n == null ? null : miles(n) + " km");
export const nombre = (c: Coche) => `${c.marca} ${c.modelo}`;

export const whatsapp = (texto: string) =>
  `https://wa.me/34618300448?text=${encodeURIComponent(texto)}`;
export const whatsappCoche = (c: Coche) =>
  whatsapp(`Hola, he visto el ${nombre(c)}${c.anio ? ` de ${c.anio}` : ""} en vuestra web y quiero más información.`);

export function cuota(importe: number, meses: number, tin: number) {
  if (importe <= 0) return 0;
  const i = tin / 100 / 12;
  return i === 0 ? importe / meses : (importe * i) / (1 - Math.pow(1 + i, -meses));
}
