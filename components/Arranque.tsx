"use client";
import { useEffect } from "react";
import { prepara, arranca, ganchos } from "@/lib/web";
import type { Datos } from "@/lib/tipos";

// La página llega ya montada del servidor; esto solo la pone en marcha en el navegador.
export default function Arranque({ ruta, datos }: { ruta: string; datos: Datos }) {
  useEffect(() => {
    prepara(datos);
    if (process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) (ganchos as { solicitud: unknown }).solicitud = async (d: Record<string, string>) => (await import("@/lib/firebase")).guardaSolicitud(d);
    arranca(ruta);
  }, [ruta, datos]);
  return null;
}
