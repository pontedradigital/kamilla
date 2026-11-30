"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import { UI, type Lang } from "@/i18n/ui";
import s from "./Hero.module.css";

export default function Hero({ lang }: { lang: Lang }) {
  const t = UI[lang].hero;
  const [estatico, setEstatico] = useState(false);
  // ?estatico desliga a entrada (prints de revisão e PDF)
  useEffect(() => setEstatico(new URLSearchParams(window.location.search).has("estatico")), []);
  const words = t.start.split(" ");
  const turnWords = t.turn.split(" ");

  return (
    <section className={`${s.hero} wrap ${estatico ? s.estatico : ""}`} aria-labelledby="titulo">
      <h1 id="titulo" className={s.title}>
        {words.map((w, i) => (
          <span key={i}>
            <span className={s.wordBox}>
              <span className={s.word} style={{ "--i": i } as CSSProperties}>{w}</span>
            </span>{" "}
          </span>
        ))}
        <em className={s.turn}>
          {turnWords.map((w, i) => (
            <span key={i}>
              <span className={s.wordBox}>
                <span className={s.word} style={{ "--i": words.length + i } as CSSProperties}>{w}</span>
              </span>
              {i < turnWords.length - 1 ? " " : ""}
            </span>
          ))}
        </em>
        <span className={s.wordBox}>
          <span className={s.word} style={{ "--i": words.length + turnWords.length } as CSSProperties}>.</span>
        </span>
        <span className="sr-only">{{ pt: " Kamilla Emilia, Art Director e Designer UX/UI em São Paulo", en: " Kamilla Emilia, Art Director and UX/UI Designer in São Paulo", it: " Kamilla Emilia, Art Director e UX/UI Designer a San Paolo", es: " Kamilla Emilia, directora de arte y diseñadora UX/UI en São Paulo" }[lang]}</span>
      </h1>

      <div className={s.grid}>
        <div className={s.side}>
          <dl className={s.meta}>
            {t.meta.map(([k, v]) => (
              <div key={k}>
                <dt className="label">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <div className={s.intro}>
            <p>{t.intro}</p>
            <a href="#trabalhos" className={s.primary}>{t.cta}</a>
          </div>
        </div>

        <div className={s.stage}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/mil.svg" alt="" className={s.mil} width={243} height={250} />
          <Image
            src="/img/kamilla-emilia.webp"
            alt={t.alt}
            width={1122}
            height={1402}
            priority
            sizes="(max-width: 860px) 90vw, 36vw"
            className={s.photo}
            data-prof="0.3"
          />
        </div>
      </div>
    </section>
  );
}
