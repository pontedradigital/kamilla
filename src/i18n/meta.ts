import type { Metadata } from "next";
import { href, type Lang } from "./ui";

export const SITE = "https://kamillaemilia.com";

/** Metadados com canonical e alternância PT/EN (hreflang). `path` é o caminho em português. */
export function meta(lang: Lang, path: string, title: string, description: string, extra: Metadata = {}): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: href(lang, path),
      languages: { "pt-BR": path, en: href("en", path), "x-default": path },
    },
    openGraph: { title, description, locale: lang === "en" ? "en_US" : "pt_BR", type: "website", ...(extra.openGraph ?? {}) },
    ...extra,
  };
}

export const PAGINAS = {
  home: {
    pt: ["Kamilla Emilia · Art Director e Designer UX/UI em São Paulo", "Portfólio de Kamilla Emilia, Art Director e Designer UX/UI Sênior em São Paulo. Produtos digitais, design systems e marcas."],
    en: ["Kamilla Emilia · Art Director and UX/UI Designer in São Paulo", "Portfolio of Kamilla Emilia, Art Director and Senior UX/UI Designer in São Paulo. Digital products, design systems and brands."],
  },
  sobre: {
    pt: ["Sobre · Kamilla Emilia", "Kamilla Emilia, Designer UX/UI Sênior e Art Director em São Paulo: da tecnologia ao design, com 10 anos de experiência."],
    en: ["About · Kamilla Emilia", "Kamilla Emilia, Senior UX/UI Designer and Art Director in São Paulo: from technology to design, with 10 years of experience."],
  },
  contato: {
    pt: ["Contato · Kamilla Emilia", "Fale com Kamilla Emilia por e-mail, WhatsApp ou LinkedIn."],
    en: ["Contact · Kamilla Emilia", "Get in touch with Kamilla Emilia by email, WhatsApp or LinkedIn."],
  },
  privacidade: {
    pt: ["Privacidade · Kamilla Emilia", "Como este site trata os dados de quem visita."],
    en: ["Privacy · Kamilla Emilia", "How this site handles visitor data."],
  },
} as const;
