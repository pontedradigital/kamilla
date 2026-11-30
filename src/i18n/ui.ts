export type Lang = "pt" | "en" | "it" | "es";
export const IDIOMAS: Lang[] = ["pt", "en", "it", "es"];
/** Código para hreflang e atributo lang. */
export const HREFLANG: Record<Lang, string> = { pt: "pt-BR", en: "en", it: "it", es: "es" };

/** Prefixa o caminho com /en, /it ou /es (o português fica sem prefixo). */
export const href = (lang: Lang, path: string) => (lang === "pt" ? path : path === "/" ? `/${lang}` : `/${lang}${path}`);

/** Caminho equivalente em cada idioma. */
export const outroIdioma = (path: string): Record<Lang, string> => {
  const m = path.match(/^\/(en|it|es)(\/.*)?$/);
  const base = m ? m[2] || "/" : path;
  return { pt: base, en: href("en", base), it: href("it", base), es: href("es", base) };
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
      pular: "Skip projects",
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
  it: {
    skip: "Vai al contenuto",
    role: "Art Director e UX/UI Designer",
    brandLabel: "Kamilla Emilia, home page",
    nav: { trabalhos: "Lavori", sobre: "Chi sono", contato: "Contatti", fale: "Scrivimi", menu: "Menu", abrirMenu: "Apri il menu", principal: "Principale", idioma: "Lingua" },
    hero: {
      start: "Aiuto i brand a distinguersi nel",
      turn: "mondo digitale",
      meta: [["Sede", "San Paolo, Brasile"], ["Focus", "Art Director · UX/UI Designer"], ["Lingue", "Portoghese, italiano, inglese e spagnolo"]],
      intro: "Senior UX/UI Designer con 10 anni di esperienza. Oggi mi occupo di design system, plugin e automazioni con l’IA nel progetto Johnson & Johnson LATAM, in Globant.",
      cta: "Guarda i lavori",
      alt: "Kamilla Emilia seduta su una sedia con il portatile sulle ginocchia, sorridente",
    },
    home: {
      selecionados: "Lavori selezionati",
      pular: "Salta i lavori",
      verTodos: "Guarda tutti i 19 progetti",
      faco: "Cosa faccio",
      servicos: [
        ["Product design", "Ricerca, architettura dell’informazione, customer journey, flussi, wireframe e prototipi, fino all’interfaccia pronta per lo sviluppo."],
        ["Design system", "Creazione, documentazione, manutenzione e gestione dei componenti in Figma, per il team di design e per chi sviluppa."],
        ["Art direction", "Coerenza visiva tra materiali e progetti, con guida e feedback al team di design."],
        ["Web design", "Siti creativi e incentrati sull’esperienza, realizzati in WordPress e Duda."],
        ["Branding", "Identità visiva, materiali grafici, packaging, campagne digitali e stampa."],
        ["IA e automazione", "Plugin e automazioni per Figma e per il flusso di lavoro del team, che eliminano le attività ripetitive."],
      ],
      cta1: "Hai un progetto in mente?",
      cta2: "Parliamone.",
    },
    footer: { juntos: "Lavoriamo insieme", feito: "Progettato e realizzato da Kamilla Emilia", cidade: "San Paolo, Brasile", privacidade: "Privacy", redes: "Social" },
    work: {
      title: "Lavori · Kamilla Emilia",
      desc: "19 progetti di prodotto, web e brand di Kamilla Emilia: UX/UI, design system, siti web, e-commerce e branding.",
      h1a: "Progetti di prodotto, web e", h1b: "brand",
      todos: "Tutti", filtrar: "Filtra i progetti per tipo", projetos: "progetti",
    },
    projeto: { escopo: "Ambito", funcao: "Ruolo", cliente: "Cliente", ano: "Anno", visao: "Panoramica", desafio: "Sfida", abordagem: "Approccio", resultado: "Risultato", mais: "Altri progetti", verTodos: "Vedi tutti", primeira: "prima immagine del progetto", imagem: "immagine", de: "di", parceria: "Vuoi collaborare?", parceriaTexto: "Se ti è piaciuto quello che hai visto e vuoi collaborare, scrivimi!" },
  },
  es: {
    skip: "Ir al contenido",
    role: "Directora de arte y diseñadora UX/UI",
    brandLabel: "Kamilla Emilia, inicio",
    nav: { trabalhos: "Proyectos", sobre: "Sobre mí", contato: "Contacto", fale: "Escríbeme", menu: "Menú", abrirMenu: "Abrir menú", principal: "Principal", idioma: "Idioma" },
    hero: {
      start: "Ayudo a las marcas a destacar en el",
      turn: "mundo digital",
      meta: [["Base", "São Paulo, Brasil"], ["Enfoque", "Directora de arte · Diseñadora UX/UI"], ["Idiomas", "Portugués, italiano, inglés y español"]],
      intro: "Diseñadora UX/UI sénior con 10 años de experiencia. Hoy me ocupo de sistemas de diseño, plugins y automatizaciones con IA en el proyecto Johnson & Johnson LATAM, en Globant.",
      cta: "Ver proyectos",
      alt: "Kamilla Emilia sentada en una silla con el portátil en el regazo, sonriendo",
    },
    home: {
      selecionados: "Proyectos destacados",
      pular: "Saltar proyectos",
      verTodos: "Ver los 19 proyectos",
      faco: "Qué hago",
      servicos: [
        ["Diseño de producto", "Investigación, arquitectura de la información, mapas de recorrido, flujos, wireframes y prototipos, hasta la interfaz lista para desarrollo."],
        ["Sistemas de diseño", "Creación, documentación, mantenimiento y gestión de componentes en Figma, para el equipo de diseño y para quien desarrolla."],
        ["Dirección de arte", "Coherencia visual entre piezas y proyectos, con orientación y feedback para el equipo de diseño."],
        ["Diseño web", "Sitios creativos y centrados en la experiencia, implementados en WordPress y Duda."],
        ["Branding", "Identidad visual, materiales gráficos, packaging, campañas digitales e impresos."],
        ["IA y automatización", "Plugins y automatizaciones para Figma y para el flujo del equipo, que quitan del camino el trabajo repetitivo."],
      ],
      cta1: "¿Tienes un proyecto en mente?",
      cta2: "Hablemos.",
    },
    footer: { juntos: "Trabajemos juntos", feito: "Diseñado y desarrollado por Kamilla Emilia", cidade: "São Paulo, Brasil", privacidade: "Privacidad", redes: "Redes" },
    work: {
      title: "Proyectos · Kamilla Emilia",
      desc: "19 proyectos de producto, web y marca de Kamilla Emilia: UX/UI, sistemas de diseño, sitios web, e-commerce y branding.",
      h1a: "Proyectos de producto, web y", h1b: "marca",
      todos: "Todos", filtrar: "Filtrar proyectos por tipo", projetos: "proyectos",
    },
    projeto: { escopo: "Alcance", funcao: "Rol", cliente: "Cliente", ano: "Año", visao: "Resumen", desafio: "Desafío", abordagem: "Enfoque", resultado: "Resultado", mais: "Más proyectos", verTodos: "Ver todos", primeira: "primera imagen del proyecto", imagem: "imagen", de: "de", parceria: "¿Quieres que trabajemos juntos?", parceriaTexto: "Si te gustó lo que viste y quieres que trabajemos juntos, ¡escríbeme!" },
  },
} as const;

export type Dict = (typeof UI)[Lang];
