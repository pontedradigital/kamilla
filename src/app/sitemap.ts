import type { MetadataRoute } from "next";
import { projetos } from "@/data/projetos";
import { SITE } from "@/i18n/meta";
import { href } from "@/i18n/ui";

export default function sitemap(): MetadataRoute.Sitemap {
  const caminhos = ["/", "/trabalhos", "/sobre", "/contato", "/privacidade", ...projetos.map((p) => `/trabalhos/${p.slug}`)];
  return caminhos.flatMap((c) => {
    const alternates = { languages: { "pt-BR": `${SITE}${c === "/" ? "" : c}`, en: `${SITE}${href("en", c)}` } };
    const prioridade = c === "/" ? 1 : c.startsWith("/trabalhos/") ? 0.6 : 0.7;
    return [
      { url: `${SITE}${c === "/" ? "" : c}`, priority: prioridade, alternates },
      { url: `${SITE}${href("en", c)}`, priority: prioridade, alternates },
    ];
  });
}
