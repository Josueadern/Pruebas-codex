import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";
import "./premium.css";
import { NOMBRE, PUBLICA, SITIO } from "@/lib/tipos";
import { CLIENTE } from "@/cliente/config";

// El color de la marca sale de cliente/config.js
const COLORES = `:root{--rotulo:${CLIENTE.colores.principal};--rotulo-osc:${CLIENTE.colores.principalOscuro}}`;

export const metadata: Metadata = { metadataBase: new URL(SITIO), title: { default: NOMBRE, template: `%s | ${NOMBRE}` }, icons: { icon: CLIENTE.icono }, ...(!PUBLICA && { robots: { index: false, follow: false } }) };
export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head><script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js")' }} /><style dangerouslySetInnerHTML={{ __html: COLORES }} /></head>
      <body>{children}</body>
    </html>
  );
}
