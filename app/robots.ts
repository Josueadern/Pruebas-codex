import type { MetadataRoute } from "next";
import { SITIO } from "@/lib/tipos";
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: "*", allow: "/", disallow: ["/panel", "/api/", "/favoritos"] }, sitemap: SITIO + "/sitemap.xml" }; }
