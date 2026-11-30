import Link from "next/link";
import InstallApp from "./InstallApp";
import { UI, href, type Lang } from "@/i18n/ui";
import s from "./Footer.module.css";

export const CONTATO = {
  email: "kamilla.edlopes@gmail.com",
  whatsapp: "https://wa.me/5511958715455",
  whatsappTexto: "(11) 95871-5455",
  linkedin: "https://www.linkedin.com/in/kamilla-emilia-a4a14375",
};

export default function Footer({ lang }: { lang: Lang }) {
  const t = UI[lang].footer;
  return (
    <footer className={`${s.footer} wrap`} data-reveal-group>
      <p className="label" data-reveal>{t.juntos}</p>
      <a className={s.email} href={`mailto:${CONTATO.email}`} data-reveal>
        {CONTATO.email}
      </a>
      <div className={s.row}>
        <span>{t.feito}</span>
        <span>{t.cidade}</span>
        <Link href={href(lang, "/privacidade")}>{t.privacidade}</Link>
        <InstallApp lang={lang} className={s.install} />
        <nav aria-label={t.redes} className={s.social}>
          <a href={CONTATO.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={CONTATO.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </nav>
      </div>
    </footer>
  );
}
