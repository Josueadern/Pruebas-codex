import type { MetadataRoute } from "next";
import { PUBLICA, SITIO } from "@/lib/tipos";
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: "*", allow: "/", disallow: ["/panel", "/api/", "/favoritos"] }, ...(PUBLICA && { sitemap: SITIO + "/sitemap.xml" }) }; }
