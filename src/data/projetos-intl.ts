/**
 * Italiano e espanhol dos projetos (dez/2026).
 * Traduzidos a partir dos textos revisados pela Kamilla em português e inglês.
 * Termos de design seguem o uso do mercado em cada país: no italiano, os termos
 * em inglês (design system, dashboard, landing page) ficam como estão;
 * no espanhol, usa-se a forma traduzida quando ela é corrente (sistema de diseño, diseño web).
 */
export type TradIntl = {
  nome?: string;
  linha?: string;
  titulo?: string;
  escopo?: string;
  funcao?: string;
  cliente?: string;
  visaoGeral?: string[];
  abordagem?: string[];
  extra?: { titulo: string; texto: string[] };
};

export const ESCOPO_INTL: Record<"it" | "es", Record<string, string>> = {
  it: { "Design gráfico": "Graphic design" },
  es: {
    "Web design": "Diseño web",
    "Web design, e-commerce": "Diseño web, e-commerce",
    "Design gráfico": "Diseño gráfico",
    "UX/UI Design": "Diseño UX/UI",
    "UI UX Design": "Diseño UX/UI",
    "UI UX Design, mobile": "Diseño UX/UI, móvil",
    "UI UX Design, Web Design": "Diseño UX/UI, diseño web",
    "UI UX Design, dashboard": "Diseño UX/UI, dashboard",
    "UI UX Design, onboarding": "Diseño UX/UI, onboarding",
  },
};

export const IT: Record<string, TradIntl> = {
  "satoshi-art": {
    linha: "Sito di investimento in NFT, in stile cyber e tech.",
    titulo: "Un sito di investimento in NFT dal look futuristico.",
    visaoGeral: ["Sito di investimento in NFT."],
    abordagem: [
      "Il design della piattaforma immerge l’utente in uno stile cyber e tech, con un nero deciso e un rosa neon, arte 3D cromata fluttuante e una tipografia con sfumatura dal rosa al viola. Questa combinazione crea un’immagine futuristica e dinamica, con elementi che riflettono la raffinatezza e l’innovazione della piattaforma, per un’esperienza visivamente forte e coinvolgente.",
    ],
  },
  copeland: {
    linha: "Piattaforma di project management per aziende di ingegneria.",
    titulo: "Una piattaforma per le aziende di ingegneria per seguire ogni progetto.",
    funcao: "UX/UI Designer",
    visaoGeral: [
      "Questo progetto è una piattaforma di project management pensata su misura per le aziende di ingegneria, per centralizzare i processi, ridurre le inefficienze e migliorare la comunicazione con clienti e stakeholder. L’obiettivo principale è offrire una dashboard semplificata in cui gli utenti seguono facilmente le fasi del progetto, come “Aperto”, “Approvato” e “Completato”, con accesso in tempo reale ad aggiornamenti, budget e scadenze.",
      "La piattaforma permette anche di invitare i clienti via e-mail, favorendo collaborazione e trasparenza lungo tutto il ciclo di vita del progetto. Riunendo in un unico posto tutti gli strumenti necessari alla gestione dei progetti, l’app elimina la necessità di più software e crea un’esperienza più fluida per tutte le persone coinvolte.",
    ],
    abordagem: [
      "Il processo di UX design si è concentrato su un’interfaccia semplice e intuitiva, adatta sia agli ingegneri sia ai clienti senza competenze tecniche. Per questo abbiamo condotto una ricerca approfondita con gli utenti, tramite interviste e test di usabilità con le personas principali, come project manager, ingegneri e designer.",
      "Quanto emerso dalla ricerca ha guidato la creazione di un’interfaccia pulita e responsive, con un flusso logico che privilegia la facilità di navigazione e la chiarezza. Le preferenze chiave degli utenti, come report personalizzabili, visualizzazione dei dati semplice e avvisi automatici, sono state integrate nel design perché la piattaforma risponda ai bisogni reali di chi la usa: non solo funzionale, ma anche efficiente e accessibile.",
    ],
  },
  "artic-shelf": {
    linha: "App di pasti sani con consegna in frigoriferi smart.",
    titulo: "Un’app per portare i pasti sani nella routine quotidiana.",
    visaoGeral: [
      "App pensata per chi vuole inserire pasti sani nella propria routine. Tramite la piattaforma, gli utenti ordinano pasti nutrienti da una selezione di fornitori locali, consegnati in frigoriferi o punti di ritiro dedicati all’interno di edifici residenziali e commerciali.",
    ],
    abordagem: [
      "L’estetica dell’app si ispira al design dei frigoriferi creati per il progetto, con uno stile minimalista coerente. Le linee sullo sfondo riprendono gli elementi del frigorifero e fanno da guida per la composizione e l’equilibrio delle schermate. Anche gli effetti cromati e di vetro richiamano il frigorifero, dando continuità visiva e un senso di modernità.",
    ],
  },
  yourmindz: {
    linha: "Social network educativo, dal sito alla dashboard.",
    titulo: "Un social network educativo, con dibattiti aperti a tutti.",
    visaoGeral: [
      "Il progetto è stato pensato come un social network simile a Facebook, ma con un focus educativo. Permette di leggere e pubblicare notizie e articoli, seguire lezioni e corsi e ascoltare podcast. Soprattutto, offre uno spazio per creare e partecipare a dibattiti in cui persone con background diversi possono votare ed esprimere la propria opinione.",
    ],
    abordagem: [
      "Il design ha un’estetica moderna, ma mantiene un tono educativo. Usa elementi 3D metallici e sfumature, bilanciati dal nero e dal grigio, per sottolineare che, nonostante la raffinatezza tecnologica, la piattaforma è centrata su contenuti informativi.",
    ],
  },
  "winter-bears": {
    linha: "Redesign del sito di una community di NFT.",
    titulo: "Redesign del sito della community NFT Winter Bears.",
    visaoGeral: ["Redesign del sito della community di NFT. Winter Bears è una collezione di 10.000 simpatici orsi polari NFT sulla blockchain di Ethereum."],
    abordagem: [
      "Il sito attuale usa una palette pastello, con azzurro e rosa confetto, che trasmette morbidezza e tenerezza. Questi colori, però, non rendono del tutto l’unicità e la raffinatezza degli NFT Winter Bears.",
      "Il redesign aggiorna la palette verso un’estetica più moderna ed elegante, mantenendo un senso di incanto ma con un aspetto più curato e attraente. Gli elementi in stile “gamer” e la grafica 3D creano un’esperienza immersiva.",
    ],
  },
  allura: {
    linha: "Sito per la vendita di prodotti per la cura dei capelli.",
    titulo: "Un sito per la vendita di prodotti per la cura dei capelli.",
    visaoGeral: ["Sito per la vendita di prodotti per la cura dei capelli."],
  },
  fluidefi: {
    linha: "Dati arricchiti con l’IA per asset digitali DeFi.",
    titulo: "Una piattaforma di dati per asset digitali DeFi.",
    visaoGeral: [
      "Piattaforma che offre dati arricchiti con l’IA sugli asset digitali DeFi, con metriche concrete e verificabili adatte ad analisi finanziaria, modelli di IA/ML, trading algoritmico, contabilità forense, rischio assicurativo e rilevamento delle frodi.",
    ],
    abordagem: [
      "Il design e l’esperienza della piattaforma sono stati curati per offrire un’interfaccia gradevole e funzionale. Usiamo uno sfondo grigio scuro con blocchi grigio chiaro e sottili bordi bianchi, insieme a grafici stilizzati con sfumature e con il verde e il rosso per evidenziare i dati positivi e negativi.",
      "I dettagli al neon richiamano l’attenzione sulle informazioni importanti, mentre l’approccio sobrio e discreto garantisce una lettura e un’interpretazione dei dati chiare ed efficienti, per un’esperienza fluida.",
    ],
  },
  "vallencia-fashion": {
    linha: "Marchio di lingerie fondato su comfort, innovazione e femminilità.",
    titulo: "Un marchio di lingerie tra eleganza e sensualità discreta.",
    visaoGeral: ["Marchio di lingerie che serve il mercato femminile all’ingrosso. Il concept del progetto era comfort, innovazione e femminilità."],
    abordagem: [
      "Il logo di “Vallência Fashion” trasmette eleganza e raffinatezza, ideali per un marchio di lingerie femminile. La tipografia graziata e il cuore con una rosa stilizzata evocano femminilità, romanticismo e delicatezza, rafforzando il legame con la moda intima. Il disegno minimalista delle lettere “V” e “A” dà un tono moderno, bilanciato dallo sfondo color vinaccia intenso, che suggerisce sensualità e lusso. Nel complesso, il logo crea un’identità visiva raffinata e distintiva, in linea con il pubblico di prodotti di alta qualità.",
      "La Gestalt è applicata con intelligenza nella rosa stilizzata, che può essere letta anche come due gambe incrociate e suggerisce, in modo sottile, una donna che indossa uno slip. Questo dettaglio simbolico rafforza il legame del marchio con il mondo della lingerie e aggiunge al design una sensualità discreta e creativa. L’unione tra simbolismo visivo e concept del prodotto rende il logo non solo elegante, ma anche fortemente evocativo della sua nicchia.",
    ],
  },
  "cartaz-mcb": {
    nome: "Premio Design MCB",
    linha: "Manifesto finalista al 28º Premio Design del Museu da Casa Brasileira.",
    titulo: "Un manifesto finalista su 657 candidature al 28º Premio Design MCB.",
    funcao: "Graphic designer, coautrice",
    cliente: "Museu da Casa Brasileira (concorso)",
    visaoGeral: [
      "Il Premio Design MCB, il più tradizionale del settore in Brasile, si tiene ogni anno ed è dedicato all’eccellenza nel design di prodotto. La comunicazione dell’evento nasce da un concorso di manifesti: chi vince non crea solo il manifesto ufficiale, ma anche l’identità visiva dell’edizione.",
      "Con la partecipazione di talenti da tutto il Paese, il nostro manifesto è stato scelto tra i 7 finalisti della 28ª edizione, su 657 candidature.",
    ],
    extra: {
      titulo: "Motivazione della giuria",
      texto: [
        "“Infine, tre lavori di studenti. Il primo, firmato da Marcelo José Tavares Silva/Mauricio Firmino da Silva Junior/Kamilla Emilia Dias Lopes, pur con una lettura meno complessa, ha il merito di tentare un dialogo con i temi centrali. Quanto agli ultimi due, di Douglas Silvério Maria e Fabio Rodrigues, peccano senza dubbio nell’esecuzione e sono ancora piuttosto acerbi. D’altra parte, però, ciascuno a suo modo cerca di proporre una visione più ampia, una prospettiva meno generica. Da qui l’inclusione di entrambi nell’elenco, e il suggerimento di non snobbarli: è proprio questo tipo di riflessione che il concorso vuole suscitare. E che la giuria vuole premiare.”",
      ],
    },
  },
  "backed-capital": {
    linha: "Dashboard per una piattaforma di criptovalute e NFT.",
    titulo: "Dashboard per una piattaforma di criptovalute e NFT.",
    visaoGeral: ["Dashboard per una piattaforma di criptovalute e NFT."],
    abordagem: [
      "Il concept della dashboard si ispira ai colori del brand della piattaforma: nero, blu neon e verde, per trasmettere modernità e tecnologia. I colori sono bilanciati per evitare il sovraccarico visivo e mantenere il design pulito e facile da navigare. Gli accenti di colore evidenziano i dati chiave, i numeri e le informazioni rilevanti, migliorando l’esperienza senza togliere fluidità alla navigazione.",
      "Il layout è pensato per essere intuitivo e semplice da usare, per un accesso rapido alle informazioni essenziali.",
    ],
  },
  canion: {
    linha: "Sito per un’imbracatura più resistente, intelligente e sicura.",
    titulo: "Sito di lancio per un’imbracatura all’avanguardia.",
    visaoGeral: [
      "Il sito presenta un’imbracatura all’avanguardia, più resistente, intelligente e sicura delle opzioni tradizionali. Questa imbracatura innovativa usa tecnologia avanzata per offrire maggiore durata, intelligenza e sicurezza.",
    ],
    abordagem: [
      "Il nero predominante crea una base solida e raffinata, mentre le sfumature blu e chiare aggiungono profondità e dinamismo. Le sfumature sono studiate per trasmettere tecnologia avanzata e innovazione, con un’esperienza visiva moderna e coinvolgente.",
      "La tipografia con sfumature grigie e bianche aggiunge raffinatezza e modernità e rafforza il carattere tecnologico del sito. Le linee e gli angoli netti danno un senso di struttura e precisione, riflettendo in modo evidente la robustezza e la funzionalità dell’imbracatura.",
    ],
  },
  consecrea: {
    linha: "E-commerce di opere uniche su spiritualità e religione.",
    titulo: "E-commerce di prodotti con opere su spiritualità e religione.",
    visaoGeral: ["E-commerce di prodotti con opere uniche dedicate alla spiritualità e alla religione."],
    abordagem: [
      "Il design del sito crea un’esperienza visiva in sintonia con il tema della spiritualità e della religione. Il viola è il colore principale e trasmette calma, misticismo e profondità, valori legati alle pratiche spirituali e religiose.",
      "Le stelle e le sottili sfumature sullo sfondo aggiungono ricchezza visiva ed evocano trascendenza e connessione con il cosmo. Le forme arrotondate usate in tutto il design danno un tocco moderno e giovane, con una sensazione di calore e morbidezza.",
    ],
  },
  enlight: {
    linha: "Piattaforma che collega studenti e docenti di un’università.",
    titulo: "Una piattaforma per studenti e docenti per gestire la vita accademica.",
    visaoGeral: ["Piattaforma pensata per collegare studenti e docenti di un’università e semplificare la gestione di tutte le attività accademiche."],
  },
  giesswein: {
    linha: "Landing page di lancio per sneaker premium in lana.",
    titulo: "Una landing page per il lancio di sneaker premium in lana.",
    visaoGeral: ["Landing page per il lancio di sneaker premium in lana."],
  },
  giraffeinvest: {
    linha: "Onboarding per investimenti a impatto sostenibile.",
    titulo: "Onboarding per investire con impatto sostenibile.",
    visaoGeral: [
      "Onboarding che offre opportunità di investimento a impatto sostenibile, permettendo alle persone di contribuire a un cambiamento concreto e allo stesso tempo ottenere un ritorno economico.",
    ],
  },
  presgistry: {
    linha: "Web app governativa per le vaccinazioni in gravidanza.",
    titulo: "Una web app per gestire le vaccinazioni in gravidanza.",
    visaoGeral: ["Web app governativa che aiuta le persone in gravidanza a gestire le vaccinazioni e fa da fonte di informazione per il pubblico."],
  },
  showroom: {
    linha: "Piattaforma per venditori e rappresentanti di prodotto.",
    titulo: "Una piattaforma per i team di vendita per mostrare i propri prodotti.",
    visaoGeral: ["Piattaforma per venditori e rappresentanti di prodotto."],
    abordagem: [
      "La semplicità del design della piattaforma è intenzionale e strategica. Blocchi semplici e sottili linee bianche creano un’interfaccia pulita e ordinata, che riduce le distrazioni e facilita la navigazione. La semplicità visiva permette di concentrarsi su ciò che conta davvero: vedere i prodotti e interagire con loro.",
      "Le immagini sono l’elemento centrale del design, perché offrono una visione chiara e diretta dei prodotti. Ogni foto è posizionata con cura perché i dettagli siano evidenti e attraenti.",
    ],
  },
  erin: {
    linha: "App per infermieri che lavorano in viaggio.",
    titulo: "Un’app per infermieri per scoprire i posti migliori dove lavorare in viaggio.",
    visaoGeral: ["Un’app per infermieri che viaggiano e vogliono scoprire i posti migliori dove lavorare lungo il percorso."],
  },
  "team-fusion": {
    linha: "Landing page di una piattaforma di onboarding e formazione.",
    titulo: "Landing page di TeamFusion, piattaforma di onboarding e apprendimento.",
    visaoGeral: [
      "Questa landing page promuove TeamFusion, una piattaforma dedicata all’onboarding dei nuovi collaboratori, alla formazione e alle certificazioni e all’apprendimento collaborativo.",
    ],
    abordagem: [
      "Il design unisce estetica e funzionalità in modo efficace. La struttura visiva usa una gerarchia chiara, con titoli d’impatto che catturano l’attenzione e grafiche che completano il testo, per un’esperienza immersiva. I colori tenui e i contrasti ben dosati rendono la navigazione piacevole e concentrata.",
    ],
  },
};

export const ES: Record<string, TradIntl> = {
  "satoshi-art": {
    linha: "Sitio de inversión en NFT, con estilo cyber y tech.",
    titulo: "Un sitio de inversión en NFT con estética futurista.",
    visaoGeral: ["Sitio de inversión en NFT."],
    abordagem: [
      "El diseño de la plataforma sumerge al usuario en un estilo cyber y tech, con negro intenso y rosa neón, arte 3D cromado flotante y una tipografía con degradado de rosa a violeta. Esta combinación crea una imagen futurista y dinámica, con elementos que reflejan la sofisticación y la innovación de la plataforma, en una experiencia visualmente impactante y atractiva.",
    ],
  },
  copeland: {
    linha: "Plataforma de gestión de proyectos para empresas de ingeniería.",
    titulo: "Una plataforma para que las empresas de ingeniería sigan cada proyecto.",
    funcao: "Diseñadora UX/UI",
    visaoGeral: [
      "Este proyecto es una plataforma de gestión de proyectos hecha a la medida de las empresas de ingeniería, para centralizar procesos, reducir ineficiencias y mejorar la comunicación con clientes y stakeholders. El objetivo principal es ofrecer un dashboard simplificado en el que los usuarios siguen con facilidad las etapas del proyecto, como “Abierto”, “Aprobado” y “Finalizado”, con acceso en tiempo real a actualizaciones, presupuestos y plazos.",
      "La plataforma también permite invitar a los clientes por correo electrónico, lo que facilita la colaboración y la transparencia durante todo el ciclo de vida del proyecto. Al reunir en un solo lugar todas las herramientas de gestión necesarias, la app elimina la necesidad de usar varios programas y crea una experiencia más fluida para todos los involucrados.",
    ],
    abordagem: [
      "El proceso de diseño UX se centró en una interfaz amigable e intuitiva, pensada tanto para ingenieros como para clientes sin formación técnica. Para eso realizamos una investigación en profundidad con usuarios, mediante entrevistas y pruebas de usabilidad con los perfiles clave, como jefes de proyecto, ingenieros y diseñadores.",
      "Los hallazgos de la investigación guiaron la creación de una interfaz limpia y responsive, con un flujo lógico que prioriza la facilidad de navegación y la claridad. Las preferencias clave de los usuarios, como informes personalizables, visualización de datos sencilla y alertas automáticas, se incorporaron al diseño para que la plataforma responda a las necesidades reales de quien la usa: no solo funcional, sino también eficiente y accesible.",
    ],
  },
  "artic-shelf": {
    linha: "App de comidas saludables con entrega en refrigeradores inteligentes.",
    titulo: "Una app para llevar las comidas saludables a la rutina diaria.",
    visaoGeral: [
      "App pensada para quienes quieren incluir comidas saludables en su rutina. A través de la plataforma, los usuarios piden comidas nutritivas de una selección de proveedores locales, que se entregan en refrigeradores o puntos de retiro ubicados en edificios residenciales y comerciales.",
    ],
    abordagem: [
      "La estética de la app se inspira en el diseño de los refrigeradores creados para el proyecto, con un estilo minimalista coherente. Las líneas del fondo retoman elementos del refrigerador y sirven de guía para la composición y el equilibrio de las pantallas. Los efectos cromados y de vidrio también remiten al refrigerador, lo que da continuidad visual y una sensación de modernidad.",
    ],
  },
  yourmindz: {
    linha: "Red social educativa, del sitio web al dashboard.",
    titulo: "Una red social educativa, con debates abiertos a todos.",
    visaoGeral: [
      "El proyecto se pensó como una red social similar a Facebook, pero con un enfoque educativo. Permite leer y publicar noticias y artículos, asistir a clases, hacer cursos y escuchar podcasts. Sobre todo, ofrece un espacio para crear y participar en debates en los que personas de orígenes diversos pueden votar y expresar su opinión.",
    ],
    abordagem: [
      "El diseño tiene una estética moderna, pero conserva un tono educativo. Usa elementos 3D metálicos y degradados, equilibrados con negro y gris, para dejar claro que, a pesar de su sofisticación tecnológica, la plataforma se centra en el contenido informativo.",
    ],
  },
  "winter-bears": {
    linha: "Rediseño del sitio de una comunidad de NFT.",
    titulo: "Rediseño del sitio de la comunidad NFT Winter Bears.",
    visaoGeral: ["Rediseño del sitio de la comunidad de NFT. Winter Bears es una colección de 10.000 encantadores osos polares NFT en la blockchain de Ethereum."],
    abordagem: [
      "El sitio actual usa una paleta pastel, con celeste y rosa bebé, que transmite suavidad y ternura. Sin embargo, estos colores no reflejan del todo la singularidad y la sofisticación de los NFT de Winter Bears.",
      "El rediseño actualiza la paleta hacia una estética más moderna y elegante, que mantiene la sensación de encanto con un aspecto más refinado y atractivo. Los elementos de estilo “gamer” y los gráficos 3D crean una experiencia inmersiva.",
    ],
  },
  allura: {
    linha: "Sitio de venta de productos para el cuidado del cabello.",
    titulo: "Un sitio de venta de productos para el cuidado del cabello.",
    visaoGeral: ["Sitio de venta de productos para el cuidado del cabello."],
  },
  fluidefi: {
    linha: "Datos enriquecidos con IA para activos digitales DeFi.",
    titulo: "Una plataforma de datos para activos digitales DeFi.",
    visaoGeral: [
      "Plataforma que ofrece datos enriquecidos con IA sobre activos digitales DeFi, con métricas accionables y auditables para análisis financiero, modelos de IA/ML, trading algorítmico, contabilidad forense, riesgo de seguros y detección de fraude.",
    ],
    abordagem: [
      "El diseño y la experiencia de la plataforma se cuidaron para ofrecer una interfaz agradable y funcional. Usamos un fondo gris oscuro con bloques gris claro y sutiles bordes blancos, junto con gráficos estilizados con degradados y con verde y rojo para destacar los datos positivos y negativos.",
      "Los detalles en neón llaman la atención sobre la información importante, mientras que el enfoque sobrio y sutil garantiza una lectura e interpretación de los datos claras y eficientes, con una experiencia fluida.",
    ],
  },
  "vallencia-fashion": {
    linha: "Marca de lencería basada en comodidad, innovación y feminidad.",
    titulo: "Una marca de lencería entre la elegancia y la sensualidad discreta.",
    visaoGeral: ["Marca de lencería que atiende al mercado femenino al por mayor. El concepto del proyecto fue comodidad, innovación y feminidad."],
    abordagem: [
      "El logotipo de “Vallência Fashion” transmite elegancia y sofisticación, ideales para una marca de lencería femenina. La tipografía con serifa y el corazón con una rosa estilizada evocan feminidad, romanticismo y delicadeza, y refuerzan el vínculo con la moda íntima. El trazo minimalista de las letras “V” y “A” aporta un aire moderno, equilibrado por el fondo color vino intenso, que sugiere sensualidad y lujo. En conjunto, el logotipo crea una identidad visual refinada y distintiva, alineada con el público de productos de alta calidad.",
      "La Gestalt se aplica con ingenio en la rosa estilizada, que también puede leerse como dos piernas cruzadas y sugiere, de forma sutil, a una mujer en ropa interior. Este detalle simbólico refuerza el vínculo de la marca con el mundo de la lencería y suma al diseño una sensualidad discreta y creativa. La unión entre simbolismo visual y concepto de producto hace que el logotipo no solo sea elegante, sino también muy evocador de su nicho.",
    ],
  },
  "cartaz-mcb": {
    nome: "Premio Design MCB",
    linha: "Cartel finalista en el 28.º Premio Design del Museu da Casa Brasileira.",
    titulo: "Un cartel finalista entre 657 candidaturas en el 28.º Premio Design MCB.",
    funcao: "Diseñadora gráfica, coautora",
    cliente: "Museu da Casa Brasileira (concurso)",
    visaoGeral: [
      "El Premio Design MCB, el más tradicional del sector en Brasil, se realiza cada año y está dedicado a la excelencia en el diseño de producto. La comunicación del evento surge de un concurso de carteles: quien gana no solo crea el cartel oficial, sino también la identidad visual de la edición.",
      "Con la participación de talentos de todo el país, nuestro cartel fue elegido entre los 7 finalistas de la 28.ª edición, entre 657 candidaturas.",
    ],
    extra: {
      titulo: "Dictamen del jurado",
      texto: [
        "“Por último, tres trabajos de estudiantes. El primero, firmado por Marcelo José Tavares Silva/Mauricio Firmino da Silva Junior/Kamilla Emilia Dias Lopes, aunque con una lectura menos compleja, tiene el mérito de intentar algún diálogo con los temas centrales. En cuanto a los dos últimos, de Douglas Silvério Maria y Fabio Rodrigues, sin duda fallan en la ejecución y todavía son bastante inmaduros. Por otro lado, cada uno a su manera busca presentar una visión más amplia, una perspectiva menos genérica. De ahí la inclusión de ambos en la lista, y la sugerencia de no menospreciarlos: son discusiones como estas las que este concurso quiere provocar. Y que el jurado quiere premiar.”",
      ],
    },
  },
  "backed-capital": {
    linha: "Dashboard para una plataforma de criptomonedas y NFT.",
    titulo: "Dashboard para una plataforma de criptomonedas y NFT.",
    visaoGeral: ["Dashboard para una plataforma de criptomonedas y NFT."],
    abordagem: [
      "El concepto del dashboard se inspira en los colores de la marca de la plataforma: negro, azul neón y verde, para transmitir modernidad y tecnología. Los colores están equilibrados para evitar la saturación visual y mantener un diseño limpio y fácil de navegar. Los acentos de color destacan los datos clave, las cifras y la información relevante, lo que mejora la experiencia sin perder fluidez en la navegación.",
      "El layout está pensado para ser intuitivo y fácil de usar, con acceso ágil a la información esencial.",
    ],
  },
  canion: {
    linha: "Sitio para un arnés más resistente, inteligente y seguro.",
    titulo: "Sitio de lanzamiento de un arnés de última generación.",
    visaoGeral: [
      "El sitio presenta un arnés de última generación, más resistente, inteligente y seguro que las opciones tradicionales. Este arnés innovador usa tecnología avanzada para ofrecer más durabilidad, inteligencia y seguridad.",
    ],
    abordagem: [
      "El negro predominante crea una base sólida y sofisticada, mientras que los degradados azules y claros aportan profundidad y dinamismo. Los degradados están pensados para transmitir tecnología avanzada e innovación, con una experiencia visual moderna y atractiva.",
      "La tipografía con degradados grises y blancos suma sofisticación y modernidad y refuerza el carácter tecnológico del sitio. Las líneas y los ángulos definidos dan una sensación de estructura y precisión, y reflejan con claridad la robustez y la funcionalidad del arnés.",
    ],
  },
  consecrea: {
    linha: "E-commerce de obras únicas sobre espiritualidad y religión.",
    titulo: "E-commerce de productos con obras sobre espiritualidad y religión.",
    visaoGeral: ["E-commerce de productos con obras únicas dedicadas a la espiritualidad y la religión."],
    abordagem: [
      "El diseño del sitio crea una experiencia visual en sintonía con el tema de la espiritualidad y la religión. El violeta es el color principal y transmite calma, misticismo y profundidad, valores asociados a las prácticas espirituales y religiosas.",
      "Las estrellas y los degradados sutiles del fondo suman riqueza visual y evocan trascendencia y conexión con el cosmos. Las formas redondeadas presentes en todo el diseño le dan un toque moderno y juvenil, con una sensación de calidez y suavidad.",
    ],
  },
  enlight: {
    linha: "Plataforma que conecta a estudiantes y docentes de una universidad.",
    titulo: "Una plataforma para que estudiantes y docentes gestionen la vida académica.",
    visaoGeral: ["Plataforma pensada para conectar a estudiantes y docentes de una universidad y facilitar la gestión de todas las actividades académicas."],
  },
  giesswein: {
    linha: "Landing page de lanzamiento de zapatillas premium de lana.",
    titulo: "Una landing page para el lanzamiento de zapatillas premium de lana.",
    visaoGeral: ["Landing page para el lanzamiento de zapatillas premium de lana."],
  },
  giraffeinvest: {
    linha: "Onboarding para inversiones con impacto sostenible.",
    titulo: "Onboarding para invertir con impacto sostenible.",
    visaoGeral: [
      "Onboarding que ofrece oportunidades de inversión con impacto sostenible, para que las personas contribuyan a un cambio real y, al mismo tiempo, obtengan un retorno financiero.",
    ],
  },
  presgistry: {
    linha: "Web app gubernamental para las vacunas en el embarazo.",
    titulo: "Una web app para gestionar las vacunas durante el embarazo.",
    visaoGeral: ["Web app gubernamental que ayuda a las personas embarazadas a gestionar sus vacunas y sirve como fuente de información para el público."],
  },
  showroom: {
    linha: "Plataforma para vendedores y representantes de producto.",
    titulo: "Una plataforma para que los equipos de ventas muestren sus productos.",
    visaoGeral: ["Plataforma para vendedores y representantes de producto."],
    abordagem: [
      "La simplicidad del diseño de la plataforma es intencional y estratégica. Bloques simples y sutiles líneas blancas crean una interfaz limpia y ordenada, que reduce las distracciones y facilita la navegación. La simplicidad visual permite concentrarse en lo que realmente importa: ver los productos e interactuar con ellos.",
      "Las imágenes son el elemento central del diseño, porque ofrecen una visión clara y directa de los productos. Cada foto está ubicada con cuidado para que los detalles se vean y resulten atractivos.",
    ],
  },
  erin: {
    linha: "App para enfermeras y enfermeros que trabajan mientras viajan.",
    titulo: "Una app para que el personal de enfermería descubra los mejores lugares para trabajar en sus viajes.",
    visaoGeral: ["Una app para enfermeras y enfermeros que viajan y quieren descubrir los mejores lugares para trabajar en el camino."],
  },
  "team-fusion": {
    linha: "Landing page de una plataforma de onboarding y capacitación.",
    titulo: "Landing page de TeamFusion, plataforma de onboarding y aprendizaje.",
    visaoGeral: [
      "Esta landing page promueve TeamFusion, una plataforma dedicada al onboarding de nuevos colaboradores, a la capacitación y las certificaciones y al aprendizaje colaborativo.",
    ],
    abordagem: [
      "El diseño combina estética y funcionalidad de forma eficaz. La estructura visual usa una jerarquía clara, con títulos de impacto que captan la atención y gráficos que complementan el texto, para una experiencia inmersiva. Los colores suaves y los contrastes bien aplicados hacen que la navegación sea agradable y enfocada.",
    ],
  },
};
