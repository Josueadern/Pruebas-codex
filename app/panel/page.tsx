import inicial from "@/data/coches.json";
import type { Coche } from "@/lib/tipos";
import Panel from "./Panel";
import "./panel.css";
export const metadata = { title: "Panel", robots: { index: false, follow: false } };
export default function PaginaPanel() { return <Panel inicial={inicial as Coche[]} />; }
