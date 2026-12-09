import type { MetadataRoute } from "next";
import { cargaDatos } from "@/lib/datos";
import { SITIO } from "@/lib/tipos";
export const revalidate = 300;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { coches } = await cargaDatos();
  return [
    ...["", "/coches", "/premium", "/furgonetas", "/oportunidades"].map((r) => ({ url: SITIO + r, changeFrequency: "daily" as const, priority: r ? 0.8 : 1 })),
    ...coches.filter((c) => c.estado !== "vendido").map((c) => ({ url: `${SITIO}/coches/${c.slug}`, lastModified: c.fecha, changeFrequency: "weekly" as const, priority: 0.7 })),
    ...["/aviso-legal", "/privacidad", "/cookies"].map((r) => ({ url: SITIO + r, priority: 0.1 })),
  ];
}
