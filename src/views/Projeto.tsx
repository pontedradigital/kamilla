import Image from "next/image";
import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { CONTATO } from "@/components/Footer";
import { local, projetos, type Projeto as P } from "@/data/projetos";
import { UI, href, type Lang } from "@/i18n/ui";
import s from "./paginas.module.css";

function Bloco({ titulo, texto, quote }: { titulo: string; texto?: string[]; quote?: boolean }) {
  if (!texto?.length) return null;
  return (
    <section className={`${s.block} ${quote ? s.quote : ""}`} data-reveal-group>
      <h2 data-reveal>{titulo}</h2>
      <div data-reveal>{texto.map((x, i) => <p key={i}>{x}</p>)}</div>
    </section>
  );
}

export default function Projeto({ base, lang }: { base: P; lang: Lang }) {
  const t = UI[lang].projeto;
  const p = local(base, lang);
  const idx = projetos.findIndex((x) => x.slug === p.slug);
  const mais = [1, 2, 3].map((k) => projetos[(idx + k) % projetos.length]);
  const doWix = ["vallencia-fashion", "cartaz-mcb"].includes(p.slug);
  const [primeira, ...resto] = p.imagens;
  const meta = ([
    [t.escopo, p.escopo],
    [t.funcao, p.funcao],
    [t.cliente, p.cliente],
    [t.ano, p.ano],
  ] as [string, string | undefined][]).filter(([, v]) => v) as [string, string][];

  return (
    <article className="wrap">
      <header className={s.top} data-reveal-group>
        <p className={`label ${s.eyebrow}`} data-reveal>{p.nome}</p>
        <h1 className={s.h1} data-reveal>{p.titulo}</h1>
        <dl className={s.meta} data-reveal>
          {meta.map(([k, v]) => (
            <div key={k}>
              <dt className="label">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </header>

      {primeira && (
        <div className={s.hero} data-zoom>
          <Image src={primeira.src} alt={`${p.nome}, ${t.primeira}`} width={primeira.w} height={primeira.h} sizes="100vw" priority />
        </div>
      )}

      <Bloco titulo={t.visao} texto={p.visaoGeral} />
      <Bloco titulo={t.desafio} texto={p.desafio} />
      <Bloco titulo={t.abordagem} texto={p.abordagem} />
      <Bloco titulo={t.resultado} texto={p.resultado} />

      {resto.length > 0 && (
        <div className={doWix ? s.galleryLoose : s.gallery}>
          {resto.map((im, i) => (
            <Image key={im.src} src={im.src} alt={`${p.nome}, ${t.imagem} ${i + 2} ${t.de} ${p.imagens.length}`} width={im.w} height={im.h} sizes={doWix ? "(max-width: 860px) 100vw, 50vw" : "100vw"} loading="lazy" />
          ))}
        </div>
      )}

      {p.extra && <Bloco titulo={p.extra.titulo} texto={p.extra.texto} quote />}

      <section className={s.block} aria-labelledby="t-parceria" data-reveal-group>
        <h2 id="t-parceria" data-reveal>{t.parceria}</h2>
        <div data-reveal>
          <p>{t.parceriaTexto}</p>
          <p><a className={s.link} href={`mailto:${CONTATO.email}`}>{CONTATO.email}</a></p>
        </div>
      </section>

      <section aria-labelledby="t-mais">
        <div className={s.moreHead}>
          <h2 id="t-mais">{t.mais}</h2>
          <Link href={href(lang, "/trabalhos")} className={s.link}>{t.verTodos}</Link>
        </div>
        <div className={s.moreGrid} data-reveal-group>
          {mais.map((m) => <ProjectCard key={m.slug} p={m} lang={lang} />)}
        </div>
      </section>
    </article>
  );
}
