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

/** Link do WhatsApp que já abre com a mensagem pronta, no idioma da página. */
const MSG_WHATS = {
  pt: "Oi Kamilla, estava navegando no seu site e adorei seu portfólio. Queria conversar com você.",
  en: "Hi Kamilla, I was browsing your website and loved your portfolio. I'd like to talk with you.",
  it: "Ciao Kamilla, stavo navigando sul tuo sito e il tuo portfolio mi è piaciuto molto. Vorrei parlare con te.",
  es: "Hola Kamilla, estaba navegando por tu sitio y me encantó tu portafolio. Me gustaría hablar contigo.",
};
export const whatsapp = (lang: Lang) => `${CONTATO.whatsapp}?text=${encodeURIComponent(MSG_WHATS[lang])}`;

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
          <a href={whatsapp(lang)} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </nav>
      </div>
    </footer>
  );
}
