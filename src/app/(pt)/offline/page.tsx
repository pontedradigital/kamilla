import type { Metadata } from "next";
import s from "@/views/paginas.module.css";

export const metadata: Metadata = { title: "Sem conexão · Kamilla Emilia", robots: { index: false } };

export default function Offline() {
  return (
    <section className={`${s.top} wrap`}>
      <h1 className={s.h1}>Você está <em>sem internet</em>.</h1>
      <p className={s.lead}>As páginas que você já abriu continuam disponíveis. Quando a conexão voltar, o resto do portfólio carrega normalmente.</p>
      <p className={s.lead} lang="en">You are offline. Pages you already opened are still available.</p>
    </section>
  );
}
