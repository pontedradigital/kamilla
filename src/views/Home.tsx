import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import Icone, { type NomeIcone } from "@/components/Icone";
import ProjectCard from "@/components/ProjectCard";
import { destaques } from "@/data/projetos";
import { UI, href, HREFLANG, type Lang } from "@/i18n/ui";
import { SITE } from "@/i18n/meta";
import s from "./secoes.module.css";

const ICONES: NomeIcone[] = ["produto", "sistemas", "direcao", "web", "branding", "ia"];

export default function Home({ lang }: { lang: Lang }) {
  const t = UI[lang].home;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${SITE}/#site`, url: SITE, name: "Kamilla Emilia", inLanguage: HREFLANG[lang], publisher: { "@id": `${SITE}/#pessoa` } },
      {
        "@type": "Person", "@id": `${SITE}/#pessoa`, name: "Kamilla Emilia", url: SITE, image: `${SITE}/img/kamilla-emilia.webp`,
        jobTitle: { pt: "Art Director e Designer UX/UI Sênior", en: "Art Director and Senior UX/UI Designer", it: "Art Director e Senior UX/UI Designer", es: "Directora de arte y diseñadora UX/UI sénior" }[lang],
        address: { "@type": "PostalAddress", addressLocality: "São Paulo", addressRegion: "SP", addressCountry: "BR" },
        knowsAbout: ["Product design", "Design systems", "Art direction", "Web design", "Branding", "UX/UI", "Figma"],
      },
      {
        "@type": "ItemList", name: t.selecionados,
        itemListElement: destaques.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.nome, url: `${SITE}${href(lang, `/trabalhos/${p.slug}`)}` })),
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Hero lang={lang} />

      <section id="trabalhos" className={`${s.section} wrap`} aria-labelledby="t-trabalhos" data-works>
        <div className={s.head}>
          <h2 id="t-trabalhos" className={s.h2} data-reveal>{t.selecionados}</h2>
          <Link href={href(lang, "/trabalhos")} className={s.more} data-reveal>{t.verTodos}</Link>
        </div>
        <div className={s.workGrid} data-works-grid>
          {destaques.map((p, i) => (
            <ProjectCard key={p.slug} p={p} lang={lang} eager={i < 2} />
          ))}
        </div>
        <a href="#t-faco" className="pular-trabalhos" data-works-pular>{t.pular}</a>
      </section>

      <section className={`${s.section} wrap`} aria-labelledby="t-faco" data-spin>
        <h2 id="t-faco" className={s.h2} data-reveal>{t.faco}</h2>
        <ul className={s.services}>
          {t.servicos.map(([titulo, d], i) => (
            <li key={titulo} data-spin-item>
              <span className={s.icon} data-spin-icon><Icone nome={ICONES[i]} tamanho={40} /></span>
              <h3 className={s.h3}>{titulo}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${s.band} wrap`} aria-labelledby="t-cta" data-reveal-group>
        <p id="t-cta" className={s.bandText} data-reveal>
          {t.cta1} <em>{t.cta2}</em>
        </p>
        <Link href={href(lang, "/contato")} className={s.btnLight} data-reveal>{UI[lang].nav.fale}</Link>
      </section>

      {/* Invólucro fixo: o GSAP envolve as flores num "pin-spacer" ao prender a seção.
          Sem ele, o React não acha o nó ao sair da home e a página quebra (removeChild). */}
      <div>
        {/* Flores pontilhadas do CV, em círculos, antes do e-mail do rodapé */}
        <div className={s.flores} aria-hidden="true" data-pixel-flores>
          <span className={`${s.disco} ${s.discoE}`} />
          <span className={`${s.disco} ${s.discoC}`} />
          <span className={`${s.disco} ${s.discoD}`} />
          <Image src="/img/flores/orquidea.webp" alt="" width={699} height={996} className={`${s.flor} ${s.florE}`} sizes="20vw" loading="lazy" />
          <Image src="/img/flores/lirio.webp" alt="" width={709} height={1252} className={`${s.flor} ${s.florC}`} sizes="26vw" loading="lazy" />
          <Image src="/img/flores/heleboro.webp" alt="" width={760} height={968} className={`${s.flor} ${s.florD}`} sizes="22vw" loading="lazy" />
        </div>
      </div>
    </>
  );
}
