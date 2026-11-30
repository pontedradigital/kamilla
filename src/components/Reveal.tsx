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
    const limpar: (() => void)[] = [];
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
        // Flores: os pixels chegam grandes, de fora da tela, e se juntam (zoom out) montando cada flor conforme a rolagem
        document.querySelectorAll<HTMLElement>("[data-pixel-flores]").forEach((box) => {
          const imgs = Array.from(box.querySelectorAll<HTMLImageElement>("img")).filter((im) => im.offsetWidth > 0);
          if (!imgs.length) return;
          const canvas = document.createElement("canvas");
          canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2";
          box.appendChild(canvas);
          limpar.push(() => canvas.remove());
          const c2d = canvas.getContext("2d")!;
          type Px = { x: number; y: number; cor: string; d: number };
          let pts: Px[] = [];
          let lado = 6;
          let prog = 0;
          const montar = () => {
            const r = box.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = r.width * dpr; canvas.height = r.height * dpr;
            c2d.setTransform(dpr, 0, 0, dpr, 0, 0);
            lado = Math.max(4, Math.round(r.width / 220));
            pts = [];
            imgs.forEach((im) => {
              if (!im.complete || !im.naturalWidth) return;
              const ir = im.getBoundingClientRect();
              const w = Math.round(ir.width / lado), h = Math.round(ir.height / lado);
              const off = document.createElement("canvas"); off.width = w; off.height = h;
              const o = off.getContext("2d", { willReadFrequently: true })!;
              o.drawImage(im, 0, 0, w, h);
              const dados = o.getImageData(0, 0, w, h).data;
              for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
                const k = (y * w + x) * 4;
                if (dados[k + 3] < 140) continue;
                pts.push({ x: ir.left - r.left + x * lado, y: ir.top - r.top + y * lado, cor: `rgb(${dados[k]},${dados[k + 1]},${dados[k + 2]})`, d: Math.random() });
              }
            });
            desenhar();
          };
          const desenhar = () => {
            const W = canvas.width, H = canvas.height;
            c2d.clearRect(0, 0, W, H);
            const cw = box.clientWidth, ch = box.clientHeight;
            const cx = cw / 2, cy = ch / 2;
            const fimImg = Math.min(1, Math.max(0, (prog - 0.82) / 0.18));
            imgs.forEach((im) => (im.style.opacity = String(fimImg)));
            if (fimImg >= 1) return;
            c2d.globalAlpha = 1 - fimImg;
            for (const p of pts) {
              // cada pixel tem seu atraso, para chegarem em ondas
              const q = Math.min(1, Math.max(0, (prog - p.d * 0.35) / 0.65));
              const e = 1 - Math.pow(1 - q, 3);
              const zoom = 1 + 7 * (1 - e);
              const x = cx + (p.x - cx) * zoom, y = cy + (p.y - cy) * zoom;
              const t = lado * (1 + 5 * (1 - e)) * 0.86;
              if (x < -t || y < -t || x > cw || y > ch || q <= 0) continue;
              c2d.fillStyle = p.cor;
              c2d.fillRect(x, y, t, t);
            }
            c2d.globalAlpha = 1;
          };
          const iniciar = () => {
            montar();
            const gatilho = ScrollTrigger.create({
              trigger: box, start: "top bottom", end: "center 55%", scrub: 0.6,
              onUpdate: (st) => { prog = st.progress; desenhar(); },
              onRefresh: (st) => { prog = st.progress; montar(); },
            });
            limpar.push(() => gatilho.kill());
          };
          Promise.all(imgs.map((im) => { im.loading = "eager"; return im.complete ? Promise.resolve() : new Promise((ok) => { im.addEventListener("load", ok, { once: true }); im.addEventListener("error", ok, { once: true }); }); })).then(() => { if (!cancelado) iniciar(); });
          limpar.push(() => imgs.forEach((im) => (im.style.opacity = "")));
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
      limpar.forEach((f) => f());
    };
  }, [path]);
  return null;
}
