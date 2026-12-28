import type { MetadataRoute } from "next";

// TODO: substituir pelo domínio público oficial quando ele estiver definido.
// Mantemos apenas as rotas institucionais para evitar consultas ao banco no build.
const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://[PREENCHER-DOMINIO]";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/vender", "/termos", "/privacidade"].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date("2026-12-28"),
    changeFrequency: path === "" ? "daily" : "monthly",
    priority: path === "" ? 1 : 0.5,
  }));
}
