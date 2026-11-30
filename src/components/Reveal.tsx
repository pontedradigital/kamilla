"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Entrada das seções no scroll: elementos com [data-reveal] sobem e aparecem em sequência.
 * O conteúdo já está visível no HTML; o GSAP só é baixado depois do carregamento,
 * e a animação só roda sem "reduzir movimento" e sem ?estatico.
 */
export default function Reveal() {
  const path = usePathname();
  useEffect(() => {
    // fecha o menu do celular depois de navegar
    document.querySelectorAll("header details[open]").forEach((d) => d.removeAttribute("open"));
    if (new URLSearchParams(window.location.search).has("estatico")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let revert = () => {};
    let cancelado = false;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ default: gsap }, { ScrollTrigger }]) => {
      if (cancelado) return;
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        document.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((group) => {
          // só anima o que ainda está abaixo da tela, para não piscar o que já foi visto
          if (group.getBoundingClientRect().top < window.innerHeight * 0.85) return;
          const items = group.querySelectorAll<HTMLElement>("[data-reveal]");
          if (!items.length) return;
          gsap.from(items, {
            y: 28,
            opacity: 0,
            duration: 0.9,
            ease: "expo.out",
            stagger: 0.08,
            scrollTrigger: { trigger: group, start: "top 82%", once: true },
          });
        });
        document.querySelectorAll<HTMLElement>("[data-drift]").forEach((el) => {
          gsap.fromTo(el, { scale: 1.08 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
        });
      });
      revert = () => ctx.revert();
    });
    return () => {
      cancelado = true;
      revert();
    };
  }, [path]);
  return null;
}
