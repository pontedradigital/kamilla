"use client";

import { useState } from "react";
import ProjectCard from "./ProjectCard";
import type { Projeto, Tipo } from "@/data/projetos";
import { UI, type Lang } from "@/i18n/ui";
import s from "./WorkList.module.css";

const TIPOS: Tipo[] = ["UX/UI", "Web", "Branding"];

export default function WorkList({ projetos, lang }: { projetos: Projeto[]; lang: Lang }) {
  const t = UI[lang].work;
  const [f, setF] = useState<"todos" | Tipo>("todos");
  const lista = f === "todos" ? projetos : projetos.filter((p) => p.tipo === f);
  const opcoes: ["todos" | Tipo, string][] = [["todos", t.todos], ...TIPOS.map((x) => [x, x] as [Tipo, string])];
  return (
    <>
      <div className={s.filters} role="group" aria-label={t.filtrar}>
        {opcoes.map(([v, rot]) => (
          <button key={v} type="button" aria-pressed={f === v} onClick={() => setF(v)} className={s.filter}>
            {rot}
            <span className={s.count}>{v === "todos" ? projetos.length : projetos.filter((p) => p.tipo === v).length}</span>
          </button>
        ))}
      </div>
      <p className={s.status} aria-live="polite">{lista.length} {t.projetos}</p>
      <div className={s.grid}>
        {lista.map((p, i) => (
          <ProjectCard key={p.slug} p={p} lang={lang} nivel={2} eager={i < 2} />
        ))}
      </div>
    </>
  );
}
