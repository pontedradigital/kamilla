import type { Lang } from "@/i18n/ui";
import s from "./paginas.module.css";

const T = {
  pt: { h1: "Privacidade", p: ["Este site não tem formulário, não pede cadastro e não usa cookies de publicidade.", "Quando você clica em e-mail, WhatsApp ou LinkedIn, a conversa acontece no aplicativo escolhido, com as regras de privacidade dele.", "Dúvidas: kamilla.edlopes@gmail.com."] },
  en: { h1: "Privacy", p: ["This site has no forms, asks for no sign-up and uses no advertising cookies.", "When you click email, WhatsApp or LinkedIn, the conversation happens in that app, under its own privacy rules.", "Questions: kamilla.edlopes@gmail.com."] },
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
