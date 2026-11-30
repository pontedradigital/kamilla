"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { outroIdioma, type Lang } from "@/i18n/ui";

export default function LangSwitch({ lang, className, label }: { lang: Lang; className?: string; label: string }) {
  const alvo = outroIdioma(usePathname() || "/");
  return (
    <span className={className} role="group" aria-label={label}>
      <Link href={alvo.pt} hrefLang="pt-BR" lang="pt-BR" aria-current={lang === "pt" ? "true" : undefined}>PT</Link>
      <Link href={alvo.en} hrefLang="en" lang="en" aria-current={lang === "en" ? "true" : undefined}>EN</Link>
    </span>
  );
}
