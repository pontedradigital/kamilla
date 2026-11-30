import imagens from "./imagens.json";

export type Imagem = { src: string; w: number; h: number };
export type Tipo = "UX/UI" | "Web" | "Branding";

export type Projeto = {
  slug: string;
  nome: string;
  tipo: Tipo;
  linha: string; // uma linha para a lista
  titulo: string; // H1 da página do projeto
  escopo: string;
  funcao?: string;
  cliente?: string;
  ano?: string;
  visaoGeral: string[];
  desafio?: string[];
  abordagem?: string[];
  resultado?: string[];
  extra?: { titulo: string; texto: string[] };
  /** true = texto escrito a partir da prancha, a confirmar com a Kamilla */
  rascunho?: boolean;
  capa: Imagem;
  imagens: Imagem[];
};

type Dados = Omit<Projeto, "capa" | "imagens">;
const img = imagens as Record<string, { capa: Imagem; imagens: Imagem[] }>;

const dados: Dados[] = [
  {
    slug: "satoshi-art",
    nome: "Satoshi.ART",
    tipo: "Web",
    linha: "Marketplace de arte digital (NFT).",
    titulo: "Marketplace para artistas digitais levarem a arte para o mundo.",
    escopo: "Web design, UX/UI",
    visaoGeral: [
      "Site de um marketplace de arte digital, com chamada para artistas, vitrine de obras e fluxo de cadastro.",
    ],
    rascunho: true,
  },
  {
    slug: "copeland",
    nome: "Copeland",
    tipo: "UX/UI",
    linha: "Plataforma de gestão de projetos para empresas de engenharia.",
    titulo: "Uma plataforma para empresas de engenharia acompanharem cada projeto.",
    escopo: "UX/UI Design, pesquisa",
    funcao: "Designer UX/UI",
    cliente: "Copeland",
    visaoGeral: [
      "Plataforma de gestão de projetos feita para empresas de engenharia centralizarem processos, reduzirem retrabalho e falarem melhor com clientes e parceiros.",
      "O painel mostra cada etapa (Aberto, Aprovado, Concluído) com atualizações, orçamento e prazos em tempo real. O cliente é convidado por e-mail e acompanha o projeto do começo ao fim, sem precisar de outro software.",
    ],
    desafio: [
      "Atender ao mesmo tempo engenheiros e clientes sem formação técnica, num lugar só, com uma navegação que os dois entendessem sem treinamento.",
    ],
    abordagem: [
      "Entrevistas e testes de usabilidade com gerentes de projeto, engenheiros e designers. O que saiu da pesquisa virou uma interface limpa e responsiva, com fluxo lógico, relatórios personalizáveis, gráficos fáceis de ler e alertas automáticos.",
    ],
    resultado: [
      "Uma plataforma que reúne as ferramentas de gestão do projeto e deixa o andamento visível para todos os envolvidos.",
    ],
  },
  { slug: "artic-shelf", nome: "ArcticShelf", tipo: "UX/UI", linha: "App para organizar o estoque pelo celular.", titulo: "Um app para organizar o estoque da prateleira pelo celular.", escopo: "UX/UI, app", visaoGeral: ["Aplicativo com telas claras e diretas para cadastrar, encontrar e acompanhar itens do estoque."], rascunho: true },
  {
    slug: "yourmindz",
    nome: "Yourmindz",
    tipo: "UX/UI",
    linha: "Plataforma digital com identidade em 3D.",
    titulo: "Plataforma com identidade em 3D, do site à área logada.",
    escopo: "UX/UI, Web",
    visaoGeral: [
      "Site e telas internas de uma plataforma digital, com ilustrações em 3D que dão personalidade à marca e guiam o usuário pelas funcionalidades.",
    ],
    rascunho: true,
  },
  { slug: "winter-bears", nome: "Winter Bears", tipo: "Web", linha: "Lançamento de uma coleção de NFTs.", titulo: "Site de lançamento de uma coleção de NFTs.", escopo: "Web design, ilustração", visaoGeral: ["Página de lançamento de uma coleção de personagens em 3D, com roteiro, coleção e comunidade."], rascunho: true },
  {
    slug: "allura",
    nome: "Allura",
    tipo: "Web",
    linha: "E-commerce de cuidados com o cabelo.",
    titulo: "E-commerce de cuidados com o cabelo, da vitrine ao produto.",
    escopo: "Web design, e-commerce",
    visaoGeral: [
      "Loja online de uma marca de cuidados com o cabelo: página inicial, páginas de produto e conteúdo que explica a fórmula e a rotina de uso.",
    ],
    rascunho: true,
  },
  {
    slug: "fluidefi",
    nome: "Fluidefi",
    tipo: "UX/UI",
    linha: "Painel de dados para finanças descentralizadas.",
    titulo: "Painel de dados para quem investe em finanças descentralizadas.",
    escopo: "UX/UI, dashboard",
    visaoGeral: [
      "Painel em tema escuro que reúne carteira, rendimento e posições em gráficos e tabelas, para acompanhar investimentos em finanças descentralizadas.",
    ],
    rascunho: true,
  },
  {
    slug: "vallencia-fashion",
    nome: "Vallência Fashion",
    tipo: "Branding",
    linha: "Marca de lingerie com conforto, inovação e feminilidade.",
    titulo: "Uma marca de lingerie entre a elegância e a sensualidade discreta.",
    escopo: "Branding, identidade visual",
    cliente: "Vallência Fashion",
    visaoGeral: [
      "Marca de lingerie que atende o mercado feminino no atacado. O conceito do projeto: conforto, inovação e feminilidade.",
    ],
    abordagem: [
      "O logotipo usa tipografia serifada e um coração com uma rosa estilizada, que trazem feminilidade, romance e delicadeza. As letras V e A, minimalistas, dão o ar moderno, equilibrado pelo fundo vinho, que sugere sensualidade e luxo.",
      "A gestalt aparece na rosa estilizada, que também pode ser lida como duas pernas cruzadas, sugerindo uma mulher de calcinha. O detalhe liga a marca ao universo da lingerie com uma sensualidade discreta e criativa.",
    ],
  },
  {
    slug: "cartaz-mcb",
    nome: "Cartaz MCB",
    tipo: "Branding",
    linha: "Cartaz finalista do 28º Prêmio Design Museu da Casa Brasileira.",
    titulo: "Cartaz finalista entre 657 inscrições no 28º Prêmio Design MCB.",
    escopo: "Design gráfico, cartaz",
    funcao: "Designer gráfica, em coautoria",
    cliente: "Museu da Casa Brasileira (concurso)",
    visaoGeral: [
      "O Prêmio Design MCB, o mais tradicional do ramo no Brasil, é focado na excelência do design de produtos. A divulgação acontece por um concurso de cartazes: o vencedor cria o cartaz oficial e a identidade visual da premiação.",
      "Com talentos do país inteiro, nosso cartaz foi um dos 7 finalistas da 28ª edição, entre 657 inscrições.",
    ],
    extra: {
      titulo: "Texto do júri",
      texto: [
        "“Por último, três trabalhos de estudantes. O primeiro deles – assinado por Marcelo José Tavares Silva/Mauricio Firmino da Silva Junior/Kamilla Emilia Dias Lopes – ainda que de leitura pouco complexa, tem o mérito de ensaiar algum diálogo com os temas centrais.”",
      ],
    },
  },
  { slug: "backed-capital", nome: "BackdCapital", tipo: "Web", linha: "Marketplace de NFTs com cara de banco de investimento.", titulo: "Site de um marketplace de NFTs com cara de banco de investimento.", escopo: "Web design, UX/UI", visaoGeral: ["Site e fluxo de acesso de um marketplace de NFTs, com visual escuro e sóbrio de instituição financeira."], rascunho: true },
  { slug: "canion", nome: "Canion", tipo: "Web", linha: "Site de produto com visual escuro e foco no controle.", titulo: "Site de produto com controle avançado e visual escuro.", escopo: "Web design", visaoGeral: ["Site de produto em tema escuro, com página inicial, recursos e páginas internas."], rascunho: true },
  { slug: "consecrea", nome: "Consecrea", tipo: "Web", linha: "E-commerce de moda.", titulo: "E-commerce de moda para quem veste o universo em que acredita.", escopo: "Web design, e-commerce", visaoGeral: ["Loja online de moda com vitrine, coleções e página de produto, num visual roxo que acompanha a marca."], rascunho: true },
  { slug: "enlight", nome: "Enlight", tipo: "UX/UI", linha: "Plataforma web com perfis e painéis.", titulo: "Plataforma web com perfis e painéis para acompanhar pessoas e dados.", escopo: "UX/UI, dashboard", visaoGeral: ["Plataforma com painel inicial, perfis e indicadores, desenhada para leitura rápida."], rascunho: true },
  { slug: "giesswein", nome: "Giesswein", tipo: "Web", linha: "E-commerce do tênis de lã.", titulo: "E-commerce do tênis de lã da Giesswein.", escopo: "Web design, e-commerce", visaoGeral: ["Página de loja para o tênis de lã da marca, com produto em destaque e variações."], rascunho: true },
  { slug: "giraffeinvest", nome: "Giraffeinvest", tipo: "UX/UI", linha: "Presentes que viram investimento de impacto.", titulo: "Presentes que viram investimento em um mundo melhor.", escopo: "UX/UI, Web", visaoGeral: ["Plataforma em que a pessoa escolhe uma causa e presenteia alguém com um investimento de impacto."], rascunho: true },
  { slug: "presgistry", nome: "Pregistry", tipo: "Web", linha: "Lista de presentes para gestantes.", titulo: "Lista de presentes online para gestantes.", escopo: "Web design", visaoGeral: ["Site de lista de presentes para gestantes, com vitrine de produtos e conteúdo de apoio."], rascunho: true },
  { slug: "showroom", nome: "Bacardí Showroom", tipo: "Web", linha: "Showroom digital de marcas da Bacardí.", titulo: "Um showroom digital para as marcas da Bacardí.", escopo: "Web design, UX/UI", cliente: "Bacardí", visaoGeral: ["Página inicial de um showroom digital, com vitrine de produtos, eventos e conteúdo das marcas."], rascunho: true },
  { slug: "erin", nome: "Erin", tipo: "Web", linha: "Site institucional de uma plataforma de trabalho.", titulo: "Site institucional de uma plataforma que conecta pessoas a trabalho.", escopo: "Web design, UX/UI", visaoGeral: ["Site com home, quem somos, duas páginas de solução, contato e suporte, em tema escuro com magenta."], rascunho: true },
  { slug: "team-fusion", nome: "Team Fusion", tipo: "UX/UI", linha: "Plataforma de aprendizado para times.", titulo: "Plataforma de aprendizado para times de vendas.", escopo: "UX/UI, Web", visaoGeral: ["Páginas de onboarding, treinamento e certificação e aprendizado social de uma plataforma para times."], rascunho: true },
];

type Trad = Partial<Pick<Dados, "linha" | "titulo" | "escopo" | "funcao" | "cliente" | "visaoGeral" | "desafio" | "abordagem" | "resultado" | "extra">>;

/** Inglês. Copeland, Vallência, Soccer Art e Cartaz MCB vêm do texto original do Wix. */
const EN: Record<string, Trad> = {
  copeland: {
    linha: "Project management platform for engineering companies.",
    titulo: "A platform for engineering companies to follow every project.",
    escopo: "UX/UI Design, research",
    funcao: "UX/UI Designer",
    visaoGeral: [
      "A project management platform tailored for engineering companies to centralize their processes, reduce inefficiencies and improve communication with clients and stakeholders.",
      "A simplified dashboard tracks stages such as Open, Approved and Completed, with real-time updates, budgets and deadlines. Clients are invited by email and follow the project from start to finish, with no extra software.",
    ],
    desafio: ["Serving engineers and non-technical clients in one place, with navigation both could use without training."],
    abordagem: ["In-depth research through interviews and usability tests with project managers, engineers and designers. The insights shaped a clean, responsive interface with a logical flow, customizable reports, easy data visualization and automated alerts."],
    resultado: ["A platform that brings the project management tools together and keeps progress visible to everyone involved."],
  },
  yourmindz: { linha: "Digital platform with a 3D identity.", titulo: "A platform with a 3D identity, from website to app.", visaoGeral: ["Website and app screens for a digital platform, with 3D illustrations that give the brand personality and guide users through its features."] },
  allura: { linha: "Hair care e-commerce.", titulo: "Hair care e-commerce, from storefront to product.", escopo: "Web design, e-commerce", visaoGeral: ["Online store for a hair care brand: home page, product pages and content that explains the formula and the routine."] },
  "satoshi-art": { linha: "Digital art marketplace (NFT).", titulo: "A marketplace for digital artists to take their art out into the world.", visaoGeral: ["Website for a digital art marketplace, with a call to artists, an artwork showcase and a sign-up flow."] },
  fluidefi: { linha: "Data dashboard for decentralized finance.", titulo: "A data dashboard for people investing in decentralized finance.", visaoGeral: ["A dark-theme dashboard that brings wallet, yield and positions together in charts and tables."] },
  "vallencia-fashion": {
    linha: "Lingerie brand built on comfort, innovation and femininity.",
    titulo: "A lingerie brand between elegance and discreet sensuality.",
    escopo: "Branding, visual identity",
    visaoGeral: ["A lingerie brand that serves the female market wholesale. The concept: comfort, innovation and femininity."],
    abordagem: [
      "The logo conveys elegance and sophistication. The serif typography and the heart with a stylized rose evoke femininity, romance and delicacy. The minimalist V and A give a modern look, balanced by the deep wine background, which suggests sensuality and luxury.",
      "Gestalt is applied in the stylized rose, which can also be read as two crossed legs, subtly suggesting a woman wearing panties. The detail ties the brand to the lingerie world with discreet, creative sensuality.",
    ],
  },
  "cartaz-mcb": {
    linha: "Finalist poster at the 28th Museu da Casa Brasileira Design Award.",
    titulo: "A finalist poster out of 657 entries at the 28th MCB Design Award.",
    escopo: "Graphic design, poster",
    funcao: "Graphic designer, co-author",
    cliente: "Museu da Casa Brasileira (competition)",
    visaoGeral: [
      "The MCB Design Award, the most traditional in the field in Brazil, focuses on excellence in product design. It is promoted through a poster competition: the winner creates the official poster and the award’s visual identity.",
      "With talent from across the country, our poster was one of the 7 finalists of the 28th edition, out of 657 entries.",
    ],
    extra: { titulo: "Jury statement", texto: ["“Finally, three student works. The first one – signed by Marcelo José Tavares Silva/Mauricio Firmino da Silva Junior/Kamilla Emilia Dias Lopes – although with a less complex reading, has the merit of attempting some dialogue with the central themes.”"] },
  },
  "artic-shelf": { linha: "App to manage stock from your phone.", titulo: "An app to manage shelf stock from your phone.", visaoGeral: ["An app with clear, direct screens to register, find and track stock items."] },
  "backed-capital": { linha: "NFT marketplace that looks like an investment bank.", titulo: "Website for an NFT marketplace that looks like an investment bank.", visaoGeral: ["Website and sign-in flow for an NFT marketplace, with the dark, sober look of a financial institution."] },
  canion: { linha: "Product website with a dark look and a focus on control.", titulo: "Product website with advanced control and a dark look.", visaoGeral: ["Dark-theme product website with a home page, features and inner pages."] },
  consecrea: { linha: "Fashion e-commerce.", titulo: "Fashion e-commerce for people who wear the universe they believe in.", escopo: "Web design, e-commerce", visaoGeral: ["Online fashion store with storefront, collections and product page, in a purple look that follows the brand."] },
  enlight: { linha: "Web platform with profiles and dashboards.", titulo: "Web platform with profiles and dashboards to follow people and data.", visaoGeral: ["Platform with a home dashboard, profiles and indicators, designed for quick reading."] },
  giesswein: { linha: "E-commerce for the wool sneaker.", titulo: "E-commerce for Giesswein’s wool sneaker.", escopo: "Web design, e-commerce", visaoGeral: ["Store page for the brand’s wool sneaker, with the product in focus and its variations."] },
  giraffeinvest: { linha: "Gifts that become impact investments.", titulo: "Gifts that become an investment in a better world.", visaoGeral: ["A platform where people choose a cause and gift someone an impact investment."] },
  presgistry: { linha: "Gift registry for expecting mothers.", titulo: "An online gift registry for expecting mothers.", visaoGeral: ["Gift registry website for expecting mothers, with a product showcase and support content."] },
  "winter-bears": { linha: "Launch of an NFT collection.", titulo: "Launch website for an NFT collection.", escopo: "Web design, illustration", visaoGeral: ["Launch page for a collection of 3D characters, with roadmap, collection and community."] },
  showroom: { linha: "Digital showroom for Bacardí brands.", titulo: "A digital showroom for Bacardí brands.", visaoGeral: ["Home page of a digital showroom, with a product showcase, events and brand content."] },
  erin: { linha: "Corporate website for a job platform.", titulo: "Corporate website for a platform that connects people to work.", visaoGeral: ["Website with home, about us, two solution pages, contact and support, in a dark theme with magenta."] },
  "team-fusion": { linha: "Learning platform for teams.", titulo: "A learning platform for sales teams.", visaoGeral: ["Onboarding, training and certification, and social learning pages for a team platform."] },
};

const ESCOPO_EN: Record<string, string> = {
  "UX/UI, Web": "UX/UI, Web",
  "UX/UI, app": "UX/UI, app",
  "UX/UI, dashboard": "UX/UI, dashboard",
  "Web design, UX/UI": "Web design, UX/UI",
  "Web design": "Web design",
};

export const projetos: Projeto[] = dados.map((d) => ({ ...d, ...img[d.slug] }));

/** Projeto no idioma pedido (o inglês cai no português onde faltar tradução). */
export function local(p: Projeto, lang: "pt" | "en"): Projeto {
  if (lang === "pt") return p;
  const t = EN[p.slug] ?? {};
  return { ...p, ...t, escopo: t.escopo ?? ESCOPO_EN[p.escopo] ?? p.escopo };
}

export const destaques = ["satoshi-art", "copeland", "artic-shelf", "yourmindz", "winter-bears", "allura"]
  .map((s) => projetos.find((p) => p.slug === s)!)
  .filter(Boolean);

export const porSlug = (slug: string) => projetos.find((p) => p.slug === slug);
