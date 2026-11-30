export type Lang = "pt" | "en";

/** Prefixa o caminho com /en quando o idioma é inglês. */
export const href = (lang: Lang, path: string) => (lang === "en" ? (path === "/" ? "/en" : `/en${path}`) : path);

/** Caminho equivalente no outro idioma. */
export const outroIdioma = (path: string): { pt: string; en: string } => {
  const semEn = path === "/en" ? "/" : path.startsWith("/en/") ? path.slice(3) : path;
  return { pt: semEn, en: semEn === "/" ? "/en" : `/en${semEn}` };
};

export const UI = {
  pt: {
    skip: "Pular para o conteúdo",
    role: "Art Director e Designer UX/UI",
    brandLabel: "Kamilla Emilia, página inicial",
    nav: { trabalhos: "Trabalhos", sobre: "Sobre", contato: "Contato", fale: "Fale comigo", menu: "Menu", abrirMenu: "Abrir menu", principal: "Principal", idioma: "Idioma" },
    hero: {
      start: "Ajudando marcas a se destacarem no",
      turn: "mundo digital",
      meta: [["Base", "São Paulo, Brasil"], ["Foco", "Art Director · UX/UI Designer"], ["Idiomas", "Português, italiano, inglês e espanhol"]],
      intro: "Designer UX/UI Sênior com 10 anos de experiência. Hoje cuido de design systems, plugins e automações com IA no projeto Johnson & Johnson LATAM, na Globant.",
      cta: "Ver trabalhos",
      alt: "Kamilla Emilia sentada numa cadeira com o notebook no colo, sorrindo",
    },
    home: {
      selecionados: "Trabalhos selecionados",
      pular: "Pular trabalhos",
      verTodos: "Ver os 19 projetos",
      faco: "O que eu faço",
      servicos: [
        ["Product design", "Pesquisa, arquitetura da informação, jornadas, fluxos, wireframes e protótipos, até a interface pronta para desenvolver."],
        ["Design systems", "Criação, documentação, manutenção e gestão de componentes no Figma, para o time de design e para quem desenvolve."],
        ["Direção de arte", "Coesão visual entre peças e projetos, com orientação e feedback para o time de design."],
        ["Web design", "Sites criativos e focados na experiência, com implementação em WordPress e Duda."],
        ["Branding", "Identidade visual, materiais gráficos, embalagens, campanhas digitais e impressos."],
        ["IA e automação", "Plugins e automações para o Figma e para o fluxo do time, que tiram trabalho repetitivo do caminho."],
      ],
      cta1: "Tem um projeto em mente?",
      cta2: "Vamos conversar.",
    },
    footer: { juntos: "Vamos trabalhar juntos", feito: "Desenhado e feito por Kamilla Emilia", cidade: "São Paulo, Brasil", privacidade: "Privacidade", redes: "Redes" },
    work: {
      title: "Trabalhos · Kamilla Emilia",
      desc: "19 projetos de produto, web e marca de Kamilla Emilia: UX/UI, design systems, sites, e-commerce e branding.",
      h1a: "Projetos de produto, web e", h1b: "marca",
      todos: "Todos", filtrar: "Filtrar projetos por tipo", projetos: "projetos",
    },
    projeto: { escopo: "Escopo", funcao: "Função", cliente: "Cliente", ano: "Ano", visao: "Visão geral", desafio: "Desafio", abordagem: "Abordagem", resultado: "Resultado", mais: "Mais projetos", verTodos: "Ver todos", primeira: "primeira imagem do projeto", imagem: "imagem", de: "de", parceria: "Quer trabalhar em parceria?", parceriaTexto: "Se você gostou do que viu e quer trabalhar em parceria, entre em contato!" },
  },
  en: {
    skip: "Skip to content",
    role: "Art Director and UX/UI Designer",
    brandLabel: "Kamilla Emilia, home",
    nav: { trabalhos: "Work", sobre: "About", contato: "Contact", fale: "Get in touch", menu: "Menu", abrirMenu: "Open menu", principal: "Main", idioma: "Language" },
    hero: {
      start: "Helping brands stand out in the",
      turn: "digital world",
      meta: [["Based", "São Paulo, Brazil"], ["Focus", "Art Director · UX/UI Designer"], ["Languages", "Portuguese, Italian, English and Spanish"]],
      intro: "Senior UX/UI Designer with 10 years of experience. Today I look after design systems, plugins and AI automations on the Johnson & Johnson LATAM project at Globant.",
      cta: "See my work",
      alt: "Kamilla Emilia sitting on a chair with a laptop on her lap, smiling",
    },
    home: {
      selecionados: "Selected work",
      pular: "Skip work",
      verTodos: "See all 19 projects",
      faco: "What I do",
      servicos: [
        ["Product design", "Research, information architecture, journeys, flows, wireframes and prototypes, up to an interface ready for development."],
        ["Design systems", "Building, documenting, maintaining and managing components in Figma, for designers and developers alike."],
        ["Art direction", "Visual consistency across pieces and projects, with guidance and feedback for the design team."],
        ["Web design", "Creative, experience-focused websites, implemented in WordPress and Duda."],
        ["Branding", "Visual identity, graphic materials, packaging, digital campaigns and print."],
        ["AI and automation", "Plugins and automations for Figma and the team's workflow that take repetitive work out of the way."],
      ],
      cta1: "Have a project in mind?",
      cta2: "Let’s talk.",
    },
    footer: { juntos: "Let’s work together", feito: "Designed and built by Kamilla Emilia", cidade: "São Paulo, Brazil", privacidade: "Privacy", redes: "Social" },
    work: {
      title: "Work · Kamilla Emilia",
      desc: "19 product, web and brand projects by Kamilla Emilia: UX/UI, design systems, websites, e-commerce and branding.",
      h1a: "Product, web and", h1b: "brand projects",
      todos: "All", filtrar: "Filter projects by type", projetos: "projects",
    },
    projeto: { escopo: "Scope", funcao: "Role", cliente: "Client", ano: "Year", visao: "Overview", desafio: "Challenge", abordagem: "Approach", resultado: "Outcome", mais: "More projects", verTodos: "See all", primeira: "first project image", imagem: "image", de: "of", parceria: "Want to work together?", parceriaTexto: "If you like what you see and want to work together, get in touch!" },
  },
} as const;

export type Dict = (typeof UI)[Lang];
