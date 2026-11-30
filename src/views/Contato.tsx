import { CONTATO, whatsapp } from "@/components/Footer";
import type { Lang } from "@/i18n/ui";
import s from "./paginas.module.css";

const T = {
  pt: { h1: ["Vamos", "conversar", "?"], lead: "Me conte do seu projeto ou da vaga. Respondo por e-mail ou WhatsApp.", email: "E-mail" },
  en: { h1: ["Let’s", "talk", "."], lead: "Tell me about your project or the role. I reply by email or WhatsApp.", email: "Email" },
  it: { h1: ["Parliamo del tuo", "progetto", "."], lead: "Raccontami il tuo progetto o la posizione. Rispondo via e-mail o WhatsApp.", email: "E-mail" },
  es: { h1: ["¿Hablamos de tu", "proyecto", "?"], lead: "Cuéntame sobre tu proyecto o la vacante. Respondo por correo electrónico o WhatsApp.", email: "Correo" },
};

export default function Contato({ lang }: { lang: Lang }) {
  const t = T[lang];
  const itens: [string, string, string][] = [
    [t.email, CONTATO.email, `mailto:${CONTATO.email}`],
    ["WhatsApp", lang !== "pt" ? "+55 11 95871-5455" : CONTATO.whatsappTexto, whatsapp(lang)],
    ["LinkedIn", "kamilla-emilia", CONTATO.linkedin],
  ];
  return (
    <section className={`${s.top} wrap`} aria-labelledby="titulo" data-reveal-group>
      <h1 id="titulo" className={s.h1} data-reveal>{t.h1[0]} <em>{t.h1[1]}</em>{t.h1[2]}</h1>
      <p className={s.lead} data-reveal>{t.lead}</p>
      <ul className={s.contactList}>
        {itens.map(([k, v, link]) => (
          <li key={k} data-reveal>
            <a href={link} {...(link.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              <span className={s.k}>{k}</span>
              <span className={s.v}>{v}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
