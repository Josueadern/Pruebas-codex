import type { Metadata } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";
import Cabecera from "@/components/Cabecera";
import Pie from "@/components/Pie";

export const metadata: Metadata = {
  title: "Enrique Cruz Automóviles | Coches de ocasión en Tenerife",
  description: "Coches y furgonetas de ocasión en La Laguna, revisados en taller propio, con garantía y entrega en todas las Islas Canarias.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Cabecera />
        <main>{children}</main>
        <Pie />
      </body>
    </html>
  );
}
