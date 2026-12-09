import { readFileSync } from "node:fs";

// Las direcciones de la web antigua (WordPress) llevan a la ficha nueva de cada coche
const coches = JSON.parse(readFileSync(new URL("./data/coches.json", import.meta.url), "utf8"));

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { remotePatterns: [{ protocol: "https", hostname: "firebasestorage.googleapis.com" }, { protocol: "https", hostname: "*.firebasestorage.app" }], minimumCacheTTL: 2678400 },
  async redirects() {
    return [
      ...coches.filter((c) => c.slugAntiguo && /^[a-z0-9_-]+$/.test(c.slugAntiguo)).map((c) => ({ source: `/index.php/:a/:m/:d/${c.slugAntiguo}`, destination: `/coches/${c.slug}`, permanent: true })),
      { source: "/index.php/:resto*", destination: "/coches", permanent: true },
      { source: "/index.php", destination: "/", permanent: true },
    ];
  },
};
export default nextConfig;
