import type { Metadata } from "next";
import { href, type Lang } from "./ui";

/** Domínio oficial. Enquanto o domínio não estiver ligado, defina NEXT_PUBLIC_SITE_URL na Vercel. */
export const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://kamillaemilia.com").replace(/\/$/, "");

const KEYWORDS = {
  pt: ["Kamilla Emilia", "Art Director", "Designer UX/UI", "Designer UX/UI São Paulo", "Product Designer", "Design System", "Direção de arte", "Web design", "Branding", "Portfólio de design"],
  en: ["Kamilla Emilia", "Art Director", "UX/UI Designer", "UX/UI Designer São Paulo", "Product Designer", "Design System", "Art direction", "Web design", "Branding", "Design portfolio"],
};

/** Metadados com canonical e alternância PT/EN (hreflang). `path` é o caminho em português. */
export function meta(lang: Lang, path: string, title: string, description: string, extra: Metadata = {}): Metadata {
  return {
    title,
    description,
    keywords: KEYWORDS[lang],
    authors: [{ name: "Kamilla Emilia", url: SITE }],
    creator: "Kamilla Emilia",
    publisher: "Kamilla Emilia",
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    twitter: { card: "summary_large_image", title, description },
    alternates: {
      canonical: href(lang, path),
      languages: { "pt-BR": path, en: href("en", path), "x-default": path },
    },
    openGraph: { title, description, locale: lang === "en" ? "en_US" : "pt_BR", type: "website", siteName: "Kamilla Emilia", url: href(lang, path), ...(extra.openGraph ?? {}) },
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
