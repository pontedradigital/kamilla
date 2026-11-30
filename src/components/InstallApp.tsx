"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/i18n/ui";

type BIP = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

const T = {
  pt: { btn: "Instalar app", ios: "No iPhone: Compartilhar, depois Adicionar à Tela de Início." },
  en: { btn: "Install app", ios: "On iPhone: Share, then Add to Home Screen." },
  it: { btn: "Installa l’app", ios: "Su iPhone: Condividi, poi Aggiungi alla schermata Home." },
  es: { btn: "Instalar app", ios: "En iPhone: Compartir y luego Agregar a inicio." },
};

/** Botão de instalar: aparece no Android e no computador quando o navegador oferece; no iPhone mostra a instrução. */
export default function InstallApp({ lang, className }: { lang: Lang; className?: string }) {
  const [evt, setEvt] = useState<BIP | null>(null);
  const [ios, setIos] = useState(false);
  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)").matches;
    if (standalone) return;
    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
    if (isIos) setIos(true);
    const h = (e: Event) => { e.preventDefault(); setEvt(e as BIP); };
    window.addEventListener("beforeinstallprompt", h);
    return () => window.removeEventListener("beforeinstallprompt", h);
  }, []);
  if (evt)
    return (
      <button type="button" className={className} onClick={async () => { await evt.prompt(); setEvt(null); }}>
        {T[lang].btn}
      </button>
    );
  if (ios) return <span className={className}>{T[lang].ios}</span>;
  return null;
}
