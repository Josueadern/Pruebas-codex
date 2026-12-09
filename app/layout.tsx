import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";
import "./premium.css";
import { NOMBRE, PUBLICA, SITIO } from "@/lib/tipos";

export const metadata: Metadata = { metadataBase: new URL(SITIO), title: { default: NOMBRE, template: `%s | ${NOMBRE}` }, icons: { icon: "/icono.png" }, ...(!PUBLICA && { robots: { index: false, follow: false } }) };
export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head><script dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js")' }} /></head>
      <body>{children}</body>
    </html>
  );
}
