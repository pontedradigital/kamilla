import type { MetadataRoute } from "next";
import { projetos } from "@/data/projetos";
import { SITE } from "@/i18n/meta";
import { href, HREFLANG, IDIOMAS, type Lang } from "@/i18n/ui";

export default function sitemap(): MetadataRoute.Sitemap {
  const caminhos = ["/", "/trabalhos", "/sobre", "/contato", "/privacidade", ...projetos.map((p) => `/trabalhos/${p.slug}`)];
  return caminhos.flatMap((c) => {
    const url = (l: Lang) => `${SITE}${l === "pt" && c === "/" ? "" : href(l, c)}`;
    const alternates = { languages: Object.fromEntries(IDIOMAS.map((l) => [HREFLANG[l], url(l)])) };
    const prioridade = c === "/" ? 1 : c.startsWith("/trabalhos/") ? 0.6 : 0.7;
    return IDIOMAS.map((l) => ({ url: url(l), priority: prioridade, alternates }));
  });
}
