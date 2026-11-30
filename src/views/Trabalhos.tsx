import WorkList from "@/components/WorkList";
import { projetos } from "@/data/projetos";
import { UI, type Lang } from "@/i18n/ui";
import s from "./paginas.module.css";

export default function Trabalhos({ lang }: { lang: Lang }) {
  const t = UI[lang].work;
  return (
    <section className={`${s.top} wrap`} aria-labelledby="titulo">
      <h1 id="titulo" className={s.h1}>{t.h1a} <em>{t.h1b}</em>.</h1>
      <WorkList projetos={projetos} lang={lang} />
    </section>
  );
}
