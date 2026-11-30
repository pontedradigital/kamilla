import Image from "next/image";
import Icone, { type NomeIcone } from "@/components/Icone";
import type { Lang } from "@/i18n/ui";
import s from "./sobre.module.css";

const T = {
  pt: {
    h1: ["Design acontece no encontro entre criatividade, estratégia e", "sensibilidade"],
    lead: "Sou Designer UX/UI Sênior, com 10 anos de experiência em design e uma trajetória que conecta tecnologia, comunicação visual, estratégia e inovação. Meu background em Tecnologia da Informação me dá uma visão que vai além da interface.",
    alt: "Kamilla Emilia sentada, de blusa preta, sorrindo",
    numeros: [["flor", "10 anos", "de experiência em design"], ["globo", "4 idiomas", "português, italiano, inglês e espanhol"], ["sistemas", "2 países", "projetos no Brasil e na Itália"]] as [NomeIcone, string, string][],
    trajetoria: "Trajetória",
    etapas: [
      ["formacao", "2011 — 2015", "Da tecnologia ao design", "Técnico em informática na Etec e cinco anos no suporte de TI da Universidade São Judas Tadeu, enquanto cursava Design. Depois, extensão em UX na PUC-SP e pós em Marketing Digital na PUC Minas."],
      ["flor", "2015 — 2021", "Primeiras experiências", "Design de produto na Brawel, com modelagem 3D e protótipos em CNC. Design gráfico na Xbrindes, na Leela Estúdio e na Brumar Alimentos: embalagens, marcas e sites."],
      ["globo", "2021 — 2024", "Liderança e projetos internacionais", "Na DR Studio, todas as fases de sites e apps. Na PS Company, na Itália, liderei uma equipe de designers como Art Director."],
      ["ia", "2024 — atual", "Hoje", "Senior UI/UX Designer na Globant, no projeto Johnson & Johnson LATAM: design systems no Figma, plugins e automações com IA e apoio à Tech Lead."],
    ] as [NomeIcone, string, string, string][],
    proposito: ["Meu propósito é transformar ideias em experiências que façam sentido, gerem impacto e", "surpreendam pelos detalhes"],
    hab: "Habilidades",
    fer: "Ferramentas",
    habilidades: ["UX Design", "UI Design", "Design Systems", "Product Design", "Direção de arte", "Branding", "Web Design", "Marketing Digital", "IA e automação", "Metodologias ágeis"],
    alem: "Além das telas",
    alemSub: "O que me inspira fora do trabalho.",
    interesses: [
      ["globo", "Viagens", "Descobrir lugares novos, de preferência acampando perto da natureza ou do mar."],
      ["direcao", "Filosofia", "Podcasts que mudam o jeito de olhar para as coisas."],
      ["flor", "Artesanato", "Sempre tem um projeto feito à mão em andamento."],
      ["ia", "Videogame", "Uma boa partida para relaxar no fim do dia."],
    ] as [NomeIcone, string, string][],
  },
  en: {
    h1: ["Design happens where creativity, strategy and", "sensitivity meet"],
    lead: "I am a Senior UX/UI Designer with 10 years of experience in design and a path that connects technology, visual communication, strategy and innovation. My background in Information Technology gives me a view that goes beyond the interface.",
    alt: "Kamilla Emilia sitting, in a black top, smiling",
    numeros: [["flor", "10 years", "of experience in design"], ["globo", "4 languages", "Portuguese, Italian, English and Spanish"], ["sistemas", "2 countries", "projects in Brazil and Italy"]] as [NomeIcone, string, string][],
    trajetoria: "Journey",
    etapas: [
      ["formacao", "2011 — 2015", "From technology to design", "IT technician at Etec and five years in IT support at Universidade São Judas Tadeu while studying Design. Then a UX extension course at PUC-SP and a postgraduate degree in Digital Marketing at PUC Minas."],
      ["flor", "2015 — 2021", "First experiences", "Product design at Brawel, with 3D modeling and CNC prototypes. Graphic design at Xbrindes, Leela Estúdio and Brumar Alimentos: packaging, brands and websites."],
      ["globo", "2021 — 2024", "Leadership and international projects", "At DR Studio, every stage of websites and apps. At PS Company, in Italy, I led a team of designers as Art Director."],
      ["ia", "2024 — present", "Today", "Senior UI/UX Designer at Globant, on the Johnson & Johnson LATAM project: design systems in Figma, plugins and AI automations, and support for the Tech Lead."],
    ] as [NomeIcone, string, string, string][],
    proposito: ["My purpose is to turn ideas into experiences that make sense, create impact and", "surprise in the details"],
    hab: "Skills",
    fer: "Tools",
    habilidades: ["UX Design", "UI Design", "Design Systems", "Product Design", "Art direction", "Branding", "Web Design", "Digital Marketing", "AI and automation", "Agile methodologies"],
    alem: "Beyond screens",
    alemSub: "What inspires me outside of work.",
    interesses: [
      ["globo", "Travel", "Discovering new places, ideally camping close to nature or the sea."],
      ["direcao", "Philosophy", "Podcasts that change the way I look at things."],
      ["flor", "Crafts", "There is always a handmade project in progress."],
      ["ia", "Video games", "A good round to relax at the end of the day."],
    ] as [NomeIcone, string, string][],
  },
};

const FERRAMENTAS = ["Figma", "Photoshop", "Illustrator", "InDesign", "XD", "Sketch", "InVision", "Miro", "WordPress", "Solidworks"];

export default function Sobre({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <article className="wrap">
      <header className={s.top} data-reveal-group>
        <div className={s.intro}>
          <h1 className={s.h1} data-reveal>{t.h1[0]} <em>{t.h1[1]}</em>.</h1>
          <p className={s.lead} data-reveal>{t.lead}</p>
          <dl className={s.numeros} data-reveal>
            {t.numeros.map(([ic, big, small]) => (
              <div key={big}>
                <dt><Icone nome={ic} tamanho={32} className={s.icon} /><span className={s.big}>{big}</span></dt>
                <dd>{small}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={s.retrato}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/mil.svg" alt="" className={s.mil} width={243} height={250} />
          <Image src="/img/kamilla-emilia-sobre.webp" alt={t.alt} width={1320} height={1650} priority sizes="(max-width: 900px) 80vw, 32vw" className={s.foto} data-prof="0.35" />
          <Image src="/img/flores/heleboro.webp" alt="" width={760} height={968} className={s.florFoto} sizes="16vw" data-prof="1.1" />
        </div>
      </header>

      <section className={s.section} aria-labelledby="t-traj" data-reveal-group>
        <h2 id="t-traj" className={s.h2} data-reveal>{t.trajetoria}</h2>
        <ol className={s.etapas}>
          {t.etapas.map(([ic, per, titulo, txt]) => (
            <li key={titulo} className={s.etapa} data-reveal>
              <Icone nome={ic} tamanho={44} className={s.icon} />
              <span className={`label ${s.periodo}`}>{per}</span>
              <h3 className={s.h3}>{titulo}</h3>
              <p>{txt}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={`${s.section} ${s.proposito}`} data-reveal-group>
        <p className={s.frase} data-reveal>{t.proposito[0]} <em>{t.proposito[1]}</em>.</p>
        <div className={s.orquidea} aria-hidden="true" data-reveal>
          <span className={s.disco} />
          <Image src="/img/flores/orquidea.webp" alt="" width={699} height={996} className={s.orqImg} sizes="30vw" loading="lazy" data-prof="0.8" />
        </div>
      </section>

      <div className={`${s.section} ${s.duas}`} data-reveal-group>
        {([["sistemas", t.hab, t.habilidades], ["web", t.fer, FERRAMENTAS]] as [NomeIcone, string, string[]][]).map(([ic, titulo, itens]) => (
          <section key={titulo} aria-label={titulo} data-reveal>
            <h2 className={s.h2Small}><Icone nome={ic} tamanho={40} className={s.icon} />{titulo}</h2>
            <ul className={s.chips}>{itens.map((x) => <li key={x}>{x}</li>)}</ul>
          </section>
        ))}
      </div>

      <section className={s.section} aria-labelledby="t-alem" data-reveal-group>
        <div className={s.alemHead}>
          <h2 id="t-alem" className={s.h2} data-reveal>{t.alem}</h2>
          <p data-reveal>{t.alemSub}</p>
        </div>
        <ul className={s.interesses}>
          {t.interesses.map(([ic, titulo, txt]) => (
            <li key={titulo} data-reveal>
              <Icone nome={ic} tamanho={40} className={s.icon} />
              <h3 className={s.h3}>{titulo}</h3>
              <p>{txt}</p>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
