import Link from "next/link";
import LangSwitch from "./LangSwitch";
import { UI, href, type Lang } from "@/i18n/ui";
import s from "./Header.module.css";

export default function Header({ lang }: { lang: Lang }) {
  const t = UI[lang];
  const h = (p: string) => href(lang, p);
  return (
    <header className={`${s.bar} wrap`}>
      <Link href={h("/")} className={s.brand} aria-label={t.brandLabel}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/logo-escuro.svg" alt="" width={86} height={39} />
        <span className={s.role}>{t.role}</span>
      </Link>
      <nav aria-label={t.nav.principal} className={s.nav}>
        <Link href={h("/trabalhos")}>{t.nav.trabalhos}</Link>
        <Link href={h("/sobre")}>{t.nav.sobre}</Link>
        <LangSwitch lang={lang} className={s.lang} label={t.nav.idioma} />
        <Link href={h("/contato")} className={s.cta}>{t.nav.fale}</Link>
        <details className={s.mobile}>
          <summary aria-label={t.nav.abrirMenu}>{t.nav.menu}</summary>
          <div className={s.sheet}>
            <Link href={h("/trabalhos")}>{t.nav.trabalhos}</Link>
            <Link href={h("/sobre")}>{t.nav.sobre}</Link>
            <Link href={h("/contato")}>{t.nav.contato}</Link>
            <LangSwitch lang={lang} className={s.sheetLang} label={t.nav.idioma} />
          </div>
        </details>
      </nav>
    </header>
  );
}
