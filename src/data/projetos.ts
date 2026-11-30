import imagens from "./imagens.json";
import { IT, ES, ESCOPO_INTL } from "./projetos-intl";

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

/** Textos revisados pela Kamilla (documentos “Textos - Portfolio Kamilla Emilia”, PT e EN, nov/2026). */
const dados: Dados[] = [
  {
    slug: "satoshi-art",
    nome: "Satoshi.ART",
    tipo: "Web",
    linha: "Site de investimento em NFTs, em estilo cyber e tech.",
    titulo: "Um site de investimento em NFTs com visual futurista.",
    escopo: "Web design",
    visaoGeral: ["Site de investimento em NFTs."],
    abordagem: [
      "O design da plataforma mergulha os usuários em um estilo cyber e tech, com preto marcante e rosa neon, arte 3D cromada flutuante e tipografia com degradê do rosa ao roxo. Essa combinação cria um visual futurista e dinâmico, com elementos que refletem a sofisticação e a inovação da plataforma, entregando uma experiência visualmente marcante e envolvente.",
    ],
  },
  {
    slug: "copeland",
    nome: "Copeland",
    tipo: "UX/UI",
    linha: "Plataforma de gestão de projetos para empresas de engenharia.",
    titulo: "Uma plataforma para empresas de engenharia acompanharem cada projeto.",
    escopo: "UX/UI Design",
    funcao: "Designer UX/UI",
    cliente: "Copeland",
    visaoGeral: [
      "Este projeto é uma plataforma de gestão de projetos feita sob medida para empresas de engenharia, para centralizar processos, reduzir ineficiências e melhorar a comunicação com clientes e partes interessadas. O objetivo principal é oferecer um dashboard simplificado no qual os usuários acompanham com facilidade as etapas do projeto, como “Aberto”, “Aprovado” e “Concluído”, com acesso em tempo real a atualizações, orçamentos e prazos.",
      "A plataforma também permite convidar clientes por e-mail, possibilitando colaboração e transparência durante todo o ciclo de vida do projeto. Ao reunir em um só lugar todas as ferramentas necessárias à gestão de projetos, o app elimina a necessidade de vários softwares e cria uma experiência mais fluida para todos os envolvidos.",
    ],
    abordagem: [
      "O processo de UX Design teve como foco entregar uma interface amigável e intuitiva, que atenda tanto engenheiros quanto clientes sem formação técnica. Para isso, realizamos uma pesquisa aprofundada com usuários, por meio de entrevistas e testes de usabilidade com personas-chave, como gerentes de projeto, engenheiros e designers.",
      "Os aprendizados dessa pesquisa orientaram a criação de uma interface limpa e responsiva, com um fluxo lógico que prioriza a facilidade de navegação e a clareza. As principais preferências dos usuários, como relatórios personalizáveis, visualização simples de dados e alertas automáticos, foram incorporadas ao design para garantir que a plataforma atenda às necessidades reais de quem a usa, sendo não apenas funcional, mas também muito eficiente e acessível.",
    ],
  },
  {
    slug: "artic-shelf",
    nome: "ArticShelf",
    tipo: "UX/UI",
    linha: "App de refeições saudáveis entregues em geladeiras inteligentes.",
    titulo: "Um app para incluir refeições saudáveis na rotina.",
    escopo: "UI UX Design, mobile",
    visaoGeral: [
      "App desenvolvido para usuários que querem incluir refeições saudáveis na rotina diária. Pela plataforma, é possível pedir refeições nutritivas de uma seleção de fornecedores locais, entregues em geladeiras ou em pontos de retirada localizados em prédios residenciais e comerciais.",
    ],
    abordagem: [
      "A estética do app foi inspirada no design das geladeiras criadas para o projeto, mantendo um estilo minimalista consistente. As linhas ao fundo foram inspiradas nos elementos de design da geladeira e servem como guias de layout e equilíbrio nas telas. O uso de efeitos de cromo e vidro também reflete o design da geladeira, trazendo continuidade visual e sensação de modernidade.",
    ],
  },
  {
    slug: "yourmindz",
    nome: "Yourmindz",
    tipo: "UX/UI",
    linha: "Rede social com foco educacional, do site ao dashboard.",
    titulo: "Uma rede social educacional, com debates abertos a todos.",
    escopo: "UI UX Design, Web Design",
    visaoGeral: [
      "O projeto foi pensado para ser uma rede social semelhante ao Facebook, mas com foco educacional. Nela, os usuários podem acessar e publicar notícias e artigos, assistir a aulas, fazer cursos e ouvir podcasts. O mais importante é que a plataforma permite criar e participar de debates em que pessoas de diferentes origens podem votar e expressar suas opiniões.",
    ],
    abordagem: [
      "O design foi criado com uma estética moderna, sem perder o tom educacional. Traz elementos 3D metálicos e degradês, mas mantém o equilíbrio com preto e cinza para reforçar que, apesar da sofisticação tecnológica, a plataforma tem como foco entregar conteúdo informativo.",
    ],
  },
  {
    slug: "winter-bears",
    nome: "Winter Bears",
    tipo: "Web",
    linha: "Redesign do site de uma comunidade NFT.",
    titulo: "Redesign do site da comunidade NFT Winter Bears.",
    escopo: "Web design",
    visaoGeral: [
      "Redesign do site da comunidade NFT. Winter Bears é uma coleção de 10.000 NFTs de ursos-polares encantadores na blockchain Ethereum.",
    ],
    abordagem: [
      "O site atual usa uma paleta em tons pastel, com azul-claro e rosa-bebê, que transmite suavidade e fofura. No entanto, essas cores podem não captar totalmente a singularidade e a sofisticação dos NFTs Winter Bears.",
      "O redesign busca atualizar a paleta para refletir uma estética mais moderna e elegante, mantendo a sensação de encantamento, mas com um visual mais refinado e atraente. O uso de elementos “gamer” e de gráficos 3D cria uma experiência imersiva.",
    ],
  },
  {
    slug: "allura",
    nome: "Allura",
    tipo: "Web",
    linha: "Site para venda de produtos de cuidados com os cabelos.",
    titulo: "Site para venda de produtos de cuidados com os cabelos.",
    escopo: "Web design",
    visaoGeral: ["Site para venda de produtos de cuidados com os cabelos."],
  },
  {
    slug: "fluidefi",
    nome: "Fluidefi",
    tipo: "UX/UI",
    linha: "Dados enriquecidos por IA sobre ativos digitais de DeFi.",
    titulo: "Uma plataforma de dados sobre ativos digitais de DeFi.",
    escopo: "UI UX Design, dashboard",
    visaoGeral: [
      "Plataforma que fornece dados enriquecidos por IA sobre ativos digitais de DeFi, com métricas acionáveis e auditáveis, adequadas para análise financeira, modelagem de IA/ML, negociação algorítmica, contabilidade forense, risco de seguros e detecção de fraudes.",
    ],
    abordagem: [
      "O design e a experiência do usuário da plataforma foram meticulosamente desenvolvidos para oferecer uma interface agradável e funcional. Usamos fundo cinza-escuro com blocos em cinza mais claro e bordas brancas sutis, além de gráficos estilizados com degradês e as cores verde e vermelha para destacar dados positivos e negativos.",
      "Realces em neon chamam a atenção para informações importantes, enquanto a abordagem sóbria e sutil garante leitura e interpretação claras e eficientes dos dados, oferecendo uma experiência fluida.",
    ],
  },
  {
    slug: "vallencia-fashion",
    nome: "Vallência Fashion",
    tipo: "Branding",
    linha: "Marca de lingerie com conforto, inovação e feminilidade.",
    titulo: "Uma marca de lingerie entre a elegância e a sensualidade discreta.",
    escopo: "Branding",
    cliente: "Vallência Fashion",
    visaoGeral: [
      "Marca de lingerie que atende o mercado feminino no atacado. O conceito pensado para o projeto foi conforto, inovação e feminilidade.",
    ],
    abordagem: [
      "O logotipo da marca “Vallência Fashion” transmite elegância e sofisticação, ideal para uma marca de lingerie feminina. A tipografia serifada e o uso do coração com uma rosa estilizada evocam feminilidade, romance e delicadeza, reforçando a conexão com a moda íntima. O desenho minimalista das letras “V” e “A” traz um ar moderno, equilibrado pelo fundo em tom de vinho profundo, que sugere sensualidade e luxo. No conjunto, o logotipo cria uma identidade visual refinada, marcante e perfeitamente alinhada ao público de produtos de alta qualidade.",
      "A gestalt é aplicada com inteligência na rosa estilizada, que também pode ser interpretada como duas pernas cruzadas, sugerindo sutilmente a imagem de uma mulher de calcinha. Esse detalhe simbólico fortalece ainda mais a ligação da marca com o universo da lingerie, acrescentando ao design uma camada de sensualidade discreta e criativa. A combinação entre simbolismo visual e conceito de produto reforça a identidade da marca, tornando o logotipo não apenas elegante, mas também muito evocativo do seu nicho.",
    ],
  },
  {
    slug: "cartaz-mcb",
    nome: "Prêmio Design MCB",
    tipo: "Branding",
    linha: "Cartaz finalista do 28º Prêmio Design Museu da Casa Brasileira.",
    titulo: "Cartaz finalista entre 657 inscrições no 28º Prêmio Design MCB.",
    escopo: "Design gráfico",
    funcao: "Designer gráfica, em coautoria",
    cliente: "Museu da Casa Brasileira (concurso)",
    visaoGeral: [
      "O Prêmio Design MCB, mais tradicional do ramo no Brasil, anualmente, organiza o prestigiado Prêmio Design, focado na excelência do design de produtos. A divulgação desse evento ocorre por meio de um concurso de cartazes, no qual o vencedor não apenas cria o cartaz oficial, mas também desenvolve a identidade visual exclusiva da premiação.",
      "Com a participação de talentos de todo o país, ficamos entusiasmados ao ter nosso cartaz escolhido como um dos 7 finalistas na 28ª edição entre 657 inscrições.",
    ],
    extra: {
      titulo: "Texto do júri",
      texto: [
        "“Por último, três trabalhos de estudantes. O primeiro deles – assinado por Marcelo José Tavares Silva/Mauricio Firmino da Silva Junior/Kamilla Emilia Dias Lopes – ainda que de leitura pouco complexa, tem o mérito de ensaiar algum diálogo com os temas centrais. Já os dois últimos, de autoria de Douglas Silvério Maria e Fabio Rodrigues, sem dúvida pecam por uma execução ainda bastante imberbe. Mas, por outro lado, buscam, cada um a seu modo, apresentar uma visão mais abrangente, um ponto de vista menos genérico. Daí a inclusão de ambos na lista, bem como a sugestão de que não se torça o nariz para nenhum dos dois: são discussões assim que cabe a este concurso suscitar. E, ao júri, premiar.”",
      ],
    },
  },
  {
    slug: "backed-capital",
    nome: "Backd Capital",
    tipo: "UX/UI",
    linha: "Dashboard para uma plataforma de criptomoedas e NFTs.",
    titulo: "Dashboard para uma plataforma de criptomoedas e NFTs.",
    escopo: "UI UX Design, dashboard",
    visaoGeral: ["Dashboard para uma plataforma de criptomoedas e NFTs."],
    abordagem: [
      "O conceito de design do dashboard foi inspirado nas cores da marca da plataforma, com preto, azul neon e verde para transmitir modernidade e tecnologia. Essas cores são cuidadosamente equilibradas para evitar poluição visual, mantendo o design limpo e fácil de navegar. As cores de destaque são aplicadas de forma estratégica para realçar dados-chave, números e informações relevantes, melhorando a experiência do usuário sem perder a fluidez da navegação.",
      "O layout geral foi pensado para ser intuitivo e fácil de usar, facilitando o acesso eficiente às informações essenciais.",
    ],
  },
  {
    slug: "canion",
    nome: "Canion",
    tipo: "Web",
    linha: "Site de um arnês mais resistente, inteligente e seguro.",
    titulo: "Site de lançamento de um arnês de última geração.",
    escopo: "Web design",
    visaoGeral: [
      "O site foi desenvolvido para apresentar um arnês de última geração, mais resistente, inteligente e seguro que as opções tradicionais. Esse arnês inovador conta com tecnologia avançada para maior durabilidade, inteligência e segurança.",
    ],
    abordagem: [
      "O predomínio do preto no design estabelece uma base sólida e sofisticada, enquanto os degradês azuis e claros trazem sensação de profundidade e dinamismo. Esses degradês são cuidadosamente elaborados para transmitir tecnologia avançada e inovação, proporcionando uma experiência visual moderna e envolvente.",
      "A tipografia com degradês em cinza e branco acrescenta um toque de sofisticação e modernidade, reforçando o caráter tecnológico do site. Além disso, as linhas e os ângulos definidos dão sensação de estrutura e precisão, refletindo de forma marcante a robustez e a funcionalidade do arnês.",
    ],
  },
  {
    slug: "consecrea",
    nome: "Consecrea",
    tipo: "Web",
    linha: "E-commerce de artes exclusivas sobre espiritualidade e religião.",
    titulo: "E-commerce de produtos com artes sobre espiritualidade e religião.",
    escopo: "Web design, e-commerce",
    visaoGeral: ["E-commerce de produtos com artes exclusivas voltadas à espiritualidade e à religião."],
    abordagem: [
      "O design do site foi cuidadosamente elaborado para criar uma experiência visualmente atraente, alinhada ao tema da espiritualidade e da religião. Usamos o violeta como cor principal para transmitir calma, misticismo e profundidade, associados a práticas espirituais e religiosas.",
      "As estrelas e os degradês sutis ao fundo não só acrescentam uma rica dimensão visual como também evocam uma sensação de transcendência e conexão com o cosmos. As formas arredondadas usadas em todo o design dão um toque moderno e jovem, criando sensação de acolhimento e suavidade.",
    ],
  },
  {
    slug: "enlight",
    nome: "Enlight",
    tipo: "UX/UI",
    linha: "Plataforma que conecta estudantes e docentes de uma universidade.",
    titulo: "Uma plataforma para estudantes e docentes gerirem a vida acadêmica.",
    escopo: "UI UX Design, dashboard",
    visaoGeral: ["Plataforma criada para conectar estudantes e docentes de uma universidade, facilitando a gestão de todas as atividades acadêmicas."],
  },
  {
    slug: "giesswein",
    nome: "Giesswein",
    tipo: "Web",
    linha: "Landing page de lançamento de tênis premium de lã.",
    titulo: "Landing page para o lançamento de tênis premium de lã.",
    escopo: "Web design",
    cliente: "Giesswein",
    visaoGeral: ["Landing page para o lançamento de tênis premium de lã."],
  },
  {
    slug: "giraffeinvest",
    nome: "Giraffeinvest",
    tipo: "UX/UI",
    linha: "Onboarding de investimentos com impacto sustentável.",
    titulo: "Onboarding para investir com impacto sustentável.",
    escopo: "UI UX Design, onboarding",
    visaoGeral: [
      "Onboarding que oferece oportunidades de investimento com impacto sustentável, permitindo que as pessoas contribuam para mudanças significativas enquanto obtêm retorno financeiro.",
    ],
  },
  {
    slug: "presgistry",
    nome: "Presgistry",
    tipo: "UX/UI",
    linha: "Aplicação web governamental de vacinas para gestantes.",
    titulo: "Uma aplicação web para gestantes gerenciarem suas vacinas.",
    escopo: "UI UX Design, dashboard",
    visaoGeral: [
      "Aplicação web governamental criada para ajudar gestantes a gerenciar suas vacinas e servir como fonte de informação para o público.",
    ],
  },
  {
    slug: "showroom",
    nome: "Showroom",
    tipo: "UX/UI",
    linha: "Plataforma para equipes de vendas e representantes de produtos.",
    titulo: "Uma plataforma para equipes de vendas mostrarem seus produtos.",
    escopo: "UI UX Design",
    visaoGeral: ["Plataforma para equipes de vendas e representantes de produtos."],
    abordagem: [
      "A simplicidade do design da plataforma é intencional e estratégica. Usamos blocos simples e linhas brancas sutis para criar uma interface limpa e organizada, que ajuda a minimizar distrações e facilita a navegação. A simplicidade visual permite que os usuários se concentrem no que realmente importa: ver os produtos e interagir com eles.",
      "As imagens são um elemento central do design, pois oferecem uma visão clara e direta dos produtos. Cada foto é posicionada com cuidado para que os detalhes fiquem evidentes e atraentes.",
    ],
  },
  {
    slug: "erin",
    nome: "Erin",
    tipo: "Web",
    linha: "App para profissionais de enfermagem que trabalham viajando.",
    titulo: "Um app para profissionais de enfermagem descobrirem onde trabalhar viajando.",
    escopo: "Web design",
    visaoGeral: ["Um app para profissionais de enfermagem viajarem e descobrirem os melhores lugares para trabalhar enquanto estão em trânsito."],
  },
  {
    slug: "team-fusion",
    nome: "Team Fusion",
    tipo: "Web",
    linha: "Landing page de uma plataforma de onboarding e treinamento.",
    titulo: "Landing page da TeamFusion, plataforma de onboarding e aprendizagem.",
    escopo: "Web design",
    visaoGeral: [
      "O objetivo desta landing page é divulgar a TeamFusion, uma plataforma voltada ao onboarding de novos colaboradores, a treinamentos e certificações e à aprendizagem colaborativa.",
    ],
    abordagem: [
      "O design combina estética e funcionalidade com eficiência. A estrutura visual usa uma hierarquia clara, com títulos de impacto que prendem a atenção e gráficos que complementam o conteúdo textual, proporcionando uma experiência imersiva. As cores suaves e os contrastes bem aplicados garantem uma navegação agradável e focada.",
    ],
  },
];

type Trad = Partial<Pick<Dados, "nome" | "linha" | "titulo" | "escopo" | "funcao" | "cliente" | "visaoGeral" | "desafio" | "abordagem" | "resultado" | "extra">>;

/** Inglês: texto original da Kamilla (documento “Textos - Portfolio Kamilla Emilia”). */
const EN: Record<string, Trad> = {
  "satoshi-art": {
    linha: "NFT investment website with a cyber, tech style.",
    titulo: "An NFT investment website with a futuristic look.",
    visaoGeral: ["NFT investment website."],
    abordagem: [
      "The platform's design immerses users in a cyber and tech style, featuring bold black and neon pink colors, floating chrome 3D art, and typography with a pink-to-purple gradient. This combination creates a futuristic and dynamic visual, with elements that reflect the platform's sophistication and innovation, delivering a visually striking and engaging experience.",
    ],
  },
  copeland: {
    linha: "Project management platform for engineering companies.",
    titulo: "A platform for engineering companies to follow every project.",
    funcao: "UX/UI Designer",
    visaoGeral: [
      "This project is a project management platform specifically tailored for engineering companies to centralize their processes, reduce inefficiencies, and enhance communication with clients and stakeholders. The core objective is to provide a simplified dashboard where users can easily track project stages such as “Open,” “Approved,” and “Completed,” while having real-time access to project updates, budgets, and deadlines.",
      "The platform also enables users to invite clients via email, allowing seamless collaboration and transparency throughout the project lifecycle. By integrating all necessary project management tools into one platform, the app eliminates the need for multiple software solutions, creating a more streamlined experience for all users involved.",
    ],
    abordagem: [
      "The UX design process was focused on delivering a user-friendly and intuitive interface that caters to both engineers and non-technical clients. To achieve this, we conducted in-depth user research through interviews and usability testing with key personas like project managers, engineers, and designers.",
      "The insights gained from this research guided the creation of a clean and responsive interface, with a logical flow that prioritizes ease of navigation and clarity. Key user preferences, such as customizable reports, easy data visualization, and automated alerts, were incorporated into the design to ensure the platform meets the real-world needs of users, making it not only functional but also highly efficient and accessible.",
    ],
  },
  "artic-shelf": {
    linha: "Healthy meals app with delivery to smart refrigerators.",
    titulo: "An app to bring healthy meals into the daily routine.",
    escopo: "UI UX Design, mobile",
    visaoGeral: [
      "App designed for users who want to integrate healthy meals into their daily routine. Through the platform, users can order nutritious meals from a selection of local providers, which will be delivered to refrigerators or designated pickup points located in residential and commercial buildings.",
    ],
    abordagem: [
      "The app's aesthetics were inspired by the design of the refrigerators created for the project, maintaining a consistent minimalist style. The lines in the background were inspired by the refrigerator's design elements, serving as guides for layout and balance within the screens. The use of chrome and glass effects also reflects the refrigerator design, providing visual continuity and a sense of modernity.",
    ],
  },
  yourmindz: {
    linha: "Educational social network, from website to dashboard.",
    titulo: "An educational social network, with debates open to everyone.",
    escopo: "UI UX Design, Web Design",
    visaoGeral: [
      "The project was designed to be a social network similar to Facebook, but with an educational focus. It allows users to access and publish news, articles, attend classes, take courses, and listen to podcasts. Most importantly, it provides a platform for creating and participating in debates where people from diverse backgrounds can vote and express their opinions.",
    ],
    abordagem: [
      "The design was crafted with a modern aesthetic while still conveying an educational tone. It features metallic 3D elements and gradients, yet maintains a balance with black and gray to emphasize that, despite its technological sophistication, the platform is focused on delivering informative content.",
    ],
  },
  "winter-bears": {
    linha: "Redesign of an NFT community website.",
    titulo: "Redesign of the Winter Bears NFT community website.",
    visaoGeral: ["Redesign of the NFT community website. Winter Bears is a collection of 10,000 charming polar bear NFTs on the Ethereum blockchain."],
    abordagem: [
      "The current website uses a pastel color palette, including light blue and baby pink, which conveys a sense of softness and cuteness. However, these colors may not fully capture the uniqueness and sophistication of the Winter Bears NFTs.",
      "The redesign aims to update the color palette to reflect a more modern and elegant aesthetic, while maintaining a sense of enchantment but with a more refined and visually appealing look. The use of “gamer” elements and 3D graphics creates an immersive experience.",
    ],
  },
  allura: {
    linha: "Website for selling hair care products.",
    titulo: "A website for selling hair care products.",
    visaoGeral: ["Website for selling hair care products."],
  },
  fluidefi: {
    linha: "AI-enriched data for DeFi digital assets.",
    titulo: "A data platform for DeFi digital assets.",
    escopo: "UI UX Design, dashboard",
    visaoGeral: [
      "Platform that provides AI-enriched data for DeFi digital assets with actionable and auditable metrics suitable for financial analysis, AI/ML modeling, algorithmic trading, forensic accounting, insurance risk, and fraud detection.",
    ],
    abordagem: [
      "The design and user experience of the platform have been meticulously crafted to provide an aesthetically pleasing and functional interface. We use a dark gray background with lighter gray blocks and subtle white borders, along with stylized graphs featuring gradients and green and red colors to highlight positive and negative data.",
      "Neon highlights draw attention to important information, while the sober and subtle design approach ensures clear and efficient data reading and interpretation, offering a streamlined user experience.",
    ],
  },
  "vallencia-fashion": {
    linha: "Lingerie brand built on comfort, innovation and femininity.",
    titulo: "A lingerie brand between elegance and discreet sensuality.",
    visaoGeral: ["A lingerie brand that serves the female market wholesale. The concept envisioned in the project was comfort, innovation, and femininity."],
    abordagem: [
      "The “Vallência Fashion” brand logo conveys elegance and sophistication, ideal for a women's lingerie brand. The serif typography and the use of the heart with a stylized rose evoke femininity, romance, and delicacy, reinforcing the connection with intimate fashion. The minimalist design of the letters “V” and “A” offers a modern look, balanced by the deep wine-colored background, which suggests sensuality and luxury. Altogether, the logo creates a refined, distinctive visual identity perfectly aligned with the target audience of high-quality products.",
      "The use of gestalt is cleverly applied in the stylized rose, which can also be interpreted as two crossed legs, subtly suggesting the image of a woman wearing panties. This symbolic detail further strengthens the brand's connection to the lingerie world, adding a layer of discreet and creative sensuality to the design. The combination of visual symbolism and product concept enhances the brand's identity, making the logo not only elegant but also deeply evocative of its niche.",
    ],
  },
  "cartaz-mcb": {
    nome: "MCB Design Award",
    linha: "Finalist poster at the 28th Museu da Casa Brasileira Design Award.",
    titulo: "A finalist poster out of 657 entries at the 28th MCB Design Award.",
    escopo: "Graphic design",
    funcao: "Graphic designer, co-author",
    cliente: "Museu da Casa Brasileira (competition)",
    visaoGeral: [
      "The MCB Design Award, the most traditional in the field in Brazil, is organized annually, focusing on the excellence of product design. The promotion of this event takes place through a poster competition, in which the winner not only creates the official poster but also develops the unique visual identity of the award.",
      "With the participation of talents from across the country, we were thrilled to have our poster chosen as one of the 7 finalists in the 28th edition out of 657 entries.",
    ],
    extra: {
      titulo: "Jury statement",
      texto: [
        "“Finally, three student works. The first one – signed by Marcelo José Tavares Silva/Mauricio Firmino da Silva Junior/Kamilla Emilia Dias Lopes – although with a less complex reading, has the merit of attempting some dialogue with the central themes. As for the last two, authored by Douglas Silvério Maria and Fabio Rodrigues, they undoubtedly fall short in execution, still being quite immature. However, on the other hand, each in its own way strives to present a more comprehensive view, a less generic perspective. Hence the inclusion of both in the list, as well as the suggestion not to turn up one's nose at either: it is discussions like these that this competition is meant to provoke. And, to the jury, to reward.”",
      ],
    },
  },
  "backed-capital": {
    linha: "Dashboard for a cryptocurrency and NFT platform.",
    titulo: "Dashboard for a cryptocurrency and NFT platform.",
    escopo: "UI UX Design, dashboard",
    visaoGeral: ["Dashboard for a cryptocurrency and NFT platform."],
    abordagem: [
      "The design concept for the dashboard is inspired by the platform's branding colors, utilizing black, neon blue, and green to convey a sense of modernity and technology. These colors are carefully balanced to avoid visual clutter, ensuring that the design remains clean and easy to navigate. The color accents are strategically applied to highlight key data points, numbers, and relevant information, enhancing the user experience while maintaining fluid navigation.",
      "The overall layout is designed to be intuitive and user-friendly, facilitating efficient access to critical information.",
    ],
  },
  canion: {
    linha: "Website for a stronger, smarter and safer harness.",
    titulo: "Launch website for a cutting-edge harness.",
    visaoGeral: [
      "The website is designed to showcase a cutting-edge harness that is stronger, smarter, and safer than traditional options. This innovative harness features advanced technology for enhanced durability, intelligence, and security.",
    ],
    abordagem: [
      "The predominant use of black in the design establishes a solid and sophisticated foundation, while the blue and light gradients introduce a sense of depth and dynamism. These gradients are carefully crafted to convey a sense of advanced technology and innovation, providing a modern and engaging visual experience.",
      "The typography with gray and white gradients adds a touch of sophistication and modernity, enhancing the technological character of the site. Additionally, the defined lines and angles give a sense of structure and precision, clearly reflecting the robustness and functionality of the harness in a striking manner.",
    ],
  },
  consecrea: {
    linha: "E-commerce for unique artwork on spirituality and religion.",
    titulo: "E-commerce for products with artwork on spirituality and religion.",
    escopo: "Web design, e-commerce",
    visaoGeral: ["E-commerce for products featuring unique artwork focused on spirituality and religion."],
    abordagem: [
      "The website's design is carefully crafted to create a visually appealing experience that aligns with the theme of spirituality and religion. We use violet as the primary color to convey a sense of calm, mysticism, and depth, which are associated with spiritual and religious practices.",
      "The star elements and subtle gradients in the background not only add a rich visual dimension but also evoke a feeling of transcendence and connection with the cosmos. The rounded shapes used throughout the design give it a modern and youthful touch, creating a sense of warmth and smoothness.",
    ],
  },
  enlight: {
    linha: "Platform connecting students and faculty at a university.",
    titulo: "A platform for students and faculty to manage academic life.",
    escopo: "UI UX Design, dashboard",
    visaoGeral: ["A platform designed to connect students and faculty at a university, facilitating the management of all academic activities."],
  },
  giesswein: {
    linha: "Launch landing page for premium wool sneakers.",
    titulo: "A landing page for the launch of premium wool sneakers.",
    visaoGeral: ["Landing page for the launch of premium wool sneakers."],
  },
  giraffeinvest: {
    linha: "Onboarding for investments with sustainable impact.",
    titulo: "Onboarding to invest with sustainable impact.",
    escopo: "UI UX Design, onboarding",
    visaoGeral: [
      "Onboarding to provide opportunities for investments with sustainable impact, enabling individuals to contribute to meaningful change while achieving financial gains.",
    ],
  },
  presgistry: {
    linha: "Government web app for pregnancy vaccinations.",
    titulo: "A web app for pregnant individuals to manage their vaccinations.",
    escopo: "UI UX Design, dashboard",
    visaoGeral: ["Government web app designed to help pregnant individuals manage their vaccinations and serve as an information resource for the public."],
  },
  showroom: {
    linha: "Platform for salespeople and product representatives.",
    titulo: "A platform for sales teams to showcase their products.",
    visaoGeral: ["Platform for salespeople and product representatives."],
    abordagem: [
      "The simplicity of the platform's design is intentional and strategic. We use simple blocks and subtle white lines to create a clean and organized interface, which helps minimize distractions and facilitates navigation. The visual simplicity allows users to focus on what truly matters: viewing and interacting with the products.",
      "Images are a central element of the design, as they provide a clear and direct view of the products. Each photo is carefully positioned to ensure that the details are evident and attractive.",
    ],
  },
  erin: {
    linha: "App for nurses who work while traveling.",
    titulo: "An app for nurses to discover the best places to work on the go.",
    visaoGeral: ["An app for nurses to travel and discover the best places to work while on the go."],
  },
  "team-fusion": {
    linha: "Landing page for an onboarding and training platform.",
    titulo: "Landing page for TeamFusion, an onboarding and learning platform.",
    visaoGeral: [
      "The purpose of this landing page is to promote TeamFusion, a platform focused on onboarding new employees, training and certification, and collaborative learning.",
    ],
    abordagem: [
      "The design combines aesthetics and functionality effectively. The visual structure uses a clear hierarchy, with impactful headings that capture attention and graphics that complement the textual content, providing an immersive experience. The soft colors and well-applied contrasts ensure pleasant and focused navigation.",
    ],
  },
};

const ESCOPO_EN: Record<string, string> = {
  "Web design, e-commerce": "Web design, e-commerce",
  "Design gráfico": "Graphic design",
};

export const projetos: Projeto[] = dados.map((d) => ({ ...d, ...img[d.slug] }));

/** Projeto no idioma pedido (o inglês cai no português onde faltar tradução). */
export function local(p: Projeto, lang: "pt" | "en" | "it" | "es"): Projeto {
  if (lang === "pt") return p;
  if (lang === "en") {
    const t = EN[p.slug] ?? {};
    return { ...p, ...t, escopo: t.escopo ?? ESCOPO_EN[p.escopo] ?? p.escopo };
  }
  const t = (lang === "it" ? IT : ES)[p.slug] ?? {};
  const base = { ...p, ...(EN[p.slug] ?? {}) }; // o que não tiver tradução cai no inglês
  return { ...base, ...t, escopo: t.escopo ?? ESCOPO_INTL[lang][p.escopo] ?? base.escopo };
}

export const destaques = ["satoshi-art", "copeland", "artic-shelf", "yourmindz", "winter-bears", "allura"]
  .map((s) => projetos.find((p) => p.slug === s)!)
  .filter(Boolean);

export const porSlug = (slug: string) => projetos.find((p) => p.slug === slug);
