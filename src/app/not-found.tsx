import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import s from "@/views/paginas.module.css";

export default function NotFound() {
  return (
    <>
      <Header lang="pt" />
      <main id="conteudo">
        <section className={`${s.top} wrap`}>
          <h1 className={s.h1}>Esta página não <em>existe</em>.</h1>
          <p className={s.lead}>
            O endereço pode ter mudado. <Link href="/trabalhos" className={s.link}>Ver os trabalhos</Link>
            {" · "}
            <span lang="en">This page does not exist. <Link href="/en/trabalhos" className={s.link}>See the work</Link></span>
          </p>
        </section>
      </main>
      <Footer lang="pt" />
    </>
  );
}
