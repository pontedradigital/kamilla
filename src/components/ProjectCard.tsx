import Image from "next/image";
import Link from "next/link";
import { local, type Projeto } from "@/data/projetos";
import { href, type Lang } from "@/i18n/ui";
import s from "./ProjectCard.module.css";

type Props = { p: Projeto; lang: Lang; eager?: boolean; nivel?: 2 | 3 };

export default function ProjectCard({ p: base, lang, eager = false, nivel = 3 }: Props) {
  const p = local(base, lang);
  const H = nivel === 2 ? "h2" : "h3";
  return (
    <Link href={href(lang, `/trabalhos/${p.slug}`)} className={s.card} data-reveal>
      <div className={s.media}>
        <div className={s.parallax} data-parallax>
        <Image
          src={p.capa.src}
          alt={`${p.nome}: ${p.linha}`}
          width={p.capa.w}
          height={p.capa.h}
          sizes="(max-width: 760px) 100vw, 50vw"
          className={s.img}
          priority={eager}
        />
        </div>
      </div>
      <div className={s.meta}>
        <H className={s.name}>{p.nome}</H>
        <span className={s.type}>{p.ano ?? p.tipo}</span>
      </div>
      <p className={s.line}>{p.linha}</p>
    </Link>
  );
}
