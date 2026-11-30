import type { Metadata } from "next";
import { href, HREFLANG, IDIOMAS, type Lang } from "./ui";

/** Domínio oficial. Enquanto o domínio não estiver ligado, defina NEXT_PUBLIC_SITE_URL na Vercel. */
export const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://kamillaemilia.com").replace(/\/$/, "");

const KEYWORDS = {
  pt: ["Kamilla Emilia", "Art Director", "Designer UX/UI", "Designer UX/UI São Paulo", "Product Designer", "Design System", "Direção de arte", "Web design", "Branding", "Portfólio de design"],
  en: ["Kamilla Emilia", "Art Director", "UX/UI Designer", "UX/UI Designer São Paulo", "Product Designer", "Design System", "Art direction", "Web design", "Branding", "Design portfolio"],
  it: ["Kamilla Emilia", "Art Director", "UX/UI Designer", "UX/UI Designer San Paolo", "Product Designer", "Design System", "Direzione artistica", "Web design", "Branding", "Portfolio di design"],
  es: ["Kamilla Emilia", "Directora de arte", "Diseñadora UX/UI", "Diseñadora UX/UI São Paulo", "Diseñadora de producto", "Sistema de diseño", "Dirección de arte", "Diseño web", "Branding", "Portafolio de diseño"],
};
const LOCALE: Record<Lang, string> = { pt: "pt_BR", en: "en_US", it: "it_IT", es: "es_ES" };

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
      languages: { ...Object.fromEntries(IDIOMAS.map((l) => [HREFLANG[l], href(l, path)])), "x-default": path },
    },
    openGraph: { title, description, locale: LOCALE[lang], type: "website", siteName: "Kamilla Emilia", url: href(lang, path), ...(extra.openGraph ?? {}) },
    ...extra,
  };
}

export const PAGINAS = {
  home: {
    pt: ["Kamilla Emilia · Art Director e Designer UX/UI em São Paulo", "Portfólio de Kamilla Emilia, Art Director e Designer UX/UI Sênior em São Paulo. Produtos digitais, design systems e marcas."],
    en: ["Kamilla Emilia · Art Director and UX/UI Designer in São Paulo", "Portfolio of Kamilla Emilia, Art Director and Senior UX/UI Designer in São Paulo. Digital products, design systems and brands."],
    it: ["Kamilla Emilia · Art Director e UX/UI Designer a San Paolo", "Portfolio di Kamilla Emilia, Art Director e Senior UX/UI Designer a San Paolo. Prodotti digitali, design system e brand."],
    es: ["Kamilla Emilia · Directora de arte y diseñadora UX/UI en São Paulo", "Portafolio de Kamilla Emilia, directora de arte y diseñadora UX/UI sénior en São Paulo. Productos digitales, sistemas de diseño y marcas."],
  },
  sobre: {
    pt: ["Sobre · Kamilla Emilia", "Kamilla Emilia, Designer UX/UI Sênior e Art Director em São Paulo: da tecnologia ao design, com 10 anos de experiência."],
    en: ["About · Kamilla Emilia", "Kamilla Emilia, Senior UX/UI Designer and Art Director in São Paulo: from technology to design, with 10 years of experience."],
    it: ["Chi sono · Kamilla Emilia", "Kamilla Emilia, Senior UX/UI Designer e Art Director a San Paolo: dalla tecnologia al design, con 10 anni di esperienza."],
    es: ["Sobre mí · Kamilla Emilia", "Kamilla Emilia, diseñadora UX/UI sénior y directora de arte en São Paulo: de la tecnología al diseño, con 10 años de experiencia."],
  },
  contato: {
    pt: ["Contato · Kamilla Emilia", "Fale com Kamilla Emilia por e-mail, WhatsApp ou LinkedIn."],
    en: ["Contact · Kamilla Emilia", "Get in touch with Kamilla Emilia by email, WhatsApp or LinkedIn."],
    it: ["Contatti · Kamilla Emilia", "Scrivi a Kamilla Emilia via e-mail, WhatsApp o LinkedIn."],
    es: ["Contacto · Kamilla Emilia", "Escribe a Kamilla Emilia por correo electrónico, WhatsApp o LinkedIn."],
  },
  privacidade: {
    pt: ["Privacidade · Kamilla Emilia", "Como este site trata os dados de quem visita."],
    en: ["Privacy · Kamilla Emilia", "How this site handles visitor data."],
    it: ["Privacy · Kamilla Emilia", "Come questo sito tratta i dati di chi lo visita."],
    es: ["Privacidad · Kamilla Emilia", "Cómo este sitio trata los datos de quien lo visita."],
  },
} as const;
