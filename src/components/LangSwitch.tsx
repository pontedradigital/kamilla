"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { outroIdioma, HREFLANG, IDIOMAS, type Lang } from "@/i18n/ui";

export default function LangSwitch({ lang, className, label }: { lang: Lang; className?: string; label: string }) {
  const alvo = outroIdioma(usePathname() || "/");
  return (
    <span className={className} role="group" aria-label={label}>
      {IDIOMAS.map((l) => (
        <Link key={l} href={alvo[l]} hrefLang={HREFLANG[l]} lang={HREFLANG[l]} aria-current={lang === l ? "true" : undefined}>{l.toUpperCase()}</Link>
      ))}
    </span>
  );
}
