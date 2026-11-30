import type { Lang } from "@/i18n/ui";
import s from "./paginas.module.css";

const T = {
  pt: { h1: "Privacidade", p: ["Este site não tem formulário, não pede cadastro e não usa cookies de publicidade.", "Quando você clica em e-mail, WhatsApp ou LinkedIn, a conversa acontece no aplicativo escolhido, com as regras de privacidade dele.", "Dúvidas: kamilla.edlopes@gmail.com."] },
  en: { h1: "Privacy", p: ["This site has no forms, asks for no sign-up and uses no advertising cookies.", "When you click email, WhatsApp or LinkedIn, the conversation happens in that app, under its own privacy rules.", "Questions: kamilla.edlopes@gmail.com."] },
  it: { h1: "Privacy", p: ["Questo sito non ha moduli, non chiede registrazioni e non usa cookie pubblicitari.", "Quando clicchi su e-mail, WhatsApp o LinkedIn, la conversazione avviene nell’app scelta, secondo le sue regole sulla privacy.", "Domande: kamilla.edlopes@gmail.com."] },
  es: { h1: "Privacidad", p: ["Este sitio no tiene formularios, no pide registro y no usa cookies publicitarias.", "Cuando haces clic en correo, WhatsApp o LinkedIn, la conversación ocurre en la app elegida, con sus propias reglas de privacidad.", "Dudas: kamilla.edlopes@gmail.com."] },
};

export default function Privacidade({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <article className={`${s.top} wrap`}>
      <h1 className={s.h1}>{t.h1}</h1>
      <div className={s.prose}>{t.p.map((x, i) => <p key={i}>{x}</p>)}</div>
    </article>
  );
}
