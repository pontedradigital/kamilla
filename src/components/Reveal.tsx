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
        // Trabalhos: cada projeto entra subindo, fica, e sai sumindo para cima; volta ao rolar para cima (scrub)
        document.querySelectorAll<HTMLElement>("[data-works]").forEach((sec) => {
          sec.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
            if (el.querySelector("[data-parallax]")) return;
            gsap.fromTo(el, { y: 40, opacity: 0 }, { y: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 95%", end: "top 70%", scrub: 0.6 } });
          });
          Array.from(sec.querySelectorAll<HTMLElement>("[data-parallax]")).map((m) => m.closest<HTMLElement>("[data-reveal]")!).forEach((card, i) => {
            const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 0.8 } });
            tl.fromTo(card, { y: 160, opacity: 0, scale: 0.92, rotate: i % 2 ? 1.5 : -1.5 }, { y: 0, opacity: 1, scale: 1, rotate: 0, ease: "power2.out", duration: 0.38 })
              .to(card, { duration: 0.37 })
              .to(card, { y: -90, opacity: 0, scale: 0.95, ease: "power2.in", duration: 0.25 });
            const inner = card.querySelector<HTMLElement>("[data-parallax]");
            if (inner) gsap.fromTo(inner, { yPercent: -7, scale: 1.16 }, { yPercent: 7, scale: 1.16, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } });
          });
        });
        // O que eu faço: cada serviço gira para dentro ao descer e para fora ao subir (spin scroll)
        document.querySelectorAll<HTMLElement>("[data-spin]").forEach((sec) => {
          const titulo = sec.querySelector<HTMLElement>("[data-reveal]");
          if (titulo) gsap.fromTo(titulo, { y: 50, opacity: 0 }, { y: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: titulo, start: "top 95%", end: "top 65%", scrub: 0.6 } });
          sec.querySelectorAll<HTMLElement>("[data-spin-item]").forEach((li, i) => {
            const tl = gsap.timeline({ scrollTrigger: { trigger: li, start: "top bottom", end: "bottom top", scrub: 0.7 } });
            tl.fromTo(li, { rotationX: -75, y: 70, opacity: 0, transformOrigin: "50% 0%", transformPerspective: 900 }, { rotationX: 0, y: 0, opacity: 1, ease: "power3.out", duration: 0.4 })
              .to(li, { duration: 0.42 })
              .to(li, { rotationX: 60, y: -40, opacity: 0, ease: "power2.in", duration: 0.18 });
            const icone = li.querySelector<HTMLElement>("[data-spin-icon]");
            if (icone) gsap.fromTo(icone, { rotate: i % 2 ? 270 : -270, scale: 0.4 }, { rotate: 0, scale: 1, ease: "back.out(1.6)", scrollTrigger: { trigger: li, start: "top bottom", end: "top 60%", scrub: 0.7 } });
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
