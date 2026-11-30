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
        // Flores (fase 1 do motion): a seção fica presa na tela e cada flor é montada de baixo para cima.
        // 1) o círculo nasce de um ponto e um contorno se desenha em volta; 2) a flor sobe;
        // 3) uma "linha de montagem" sobe junto: abaixo dela a flor está completa (imagem real),
        //    acima dela só chegam os pixels, que se encaixam conforme a linha passa. Nunca aparece meia foto.
        // O espalhamento é curto e lateral, para nada sair da área da cena (no celular cortava em cima e embaixo).
        document.querySelectorAll<HTMLElement>("[data-pixel-flores]").forEach((box) => {
          const imgs = Array.from(box.querySelectorAll<HTMLImageElement>("img")).filter((im) => im.offsetWidth > 0);
          const discos = Array.from(box.querySelectorAll<HTMLElement>("span")).filter((d) => d.offsetWidth > 0);
          if (!imgs.length) return;
          const celular = window.matchMedia("(max-width: 760px)").matches;
          const canvas = document.createElement("canvas");
          canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2";
          box.appendChild(canvas);
          limpar.push(() => canvas.remove());
          const c2d = canvas.getContext("2d")!;
          const corDisco = discos[0] ? getComputedStyle(discos[0]).backgroundColor : "#222";
          // ordem de entrada: a do centro primeiro (é a maior), depois esquerda e direita
          const ATRASO = imgs.length === 1 ? [0] : [0.14, 0, 0.24];
          const DUR = imgs.length === 1 ? 1 : 0.76;

          type Bloco = { sx: number; sy: number; sw: number; sh: number; x: number; y: number; ox: number; oy: number; gira: number };
          type Fl = { im: HTMLImageElement; x: number; y: number; w: number; h: number; blocos: Bloco[]; atraso: number; disco?: { cx: number; cy: number; r: number } };
          let flores: Fl[] = [];
          let prog = 0;
          const fonte = new Map<HTMLImageElement, Uint8ClampedArray>();
          const alfa = (im: HTMLImageElement) => {
            if (!fonte.has(im)) {
              const c = document.createElement("canvas"); c.width = im.naturalWidth; c.height = im.naturalHeight;
              const cc = c.getContext("2d", { willReadFrequently: true })!;
              cc.drawImage(im, 0, 0);
              fonte.set(im, cc.getImageData(0, 0, c.width, c.height).data);
            }
            return fonte.get(im)!;
          };
          const montar = () => {
            const r = box.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = r.width * dpr; canvas.height = r.height * dpr;
            c2d.setTransform(dpr, 0, 0, dpr, 0, 0);
            const lado = Math.max(celular ? 6 : 7, Math.round(r.width / (celular ? 70 : 150)));
            flores = imgs.map((im, i) => {
              const ir = im.getBoundingClientRect();
              const x = ir.left - r.left, y = ir.top - r.top, w = ir.width, h = ir.height;
              const dr = discos[i]?.getBoundingClientRect();
              const disco = dr ? { cx: dr.left - r.left + dr.width / 2, cy: dr.top - r.top + dr.height / 2, r: dr.width / 2 } : undefined;
              const esc = im.naturalWidth / w;
              const A = alfa(im), NW = im.naturalWidth, NH = im.naturalHeight;
              const blocos: Bloco[] = [];
              for (let by = 0; by < h; by += lado) for (let bx = 0; bx < w; bx += lado) {
                const sx = Math.floor(bx * esc), sy = Math.floor(by * esc), sw = Math.ceil(lado * esc), sh = Math.ceil(lado * esc);
                let tem = false;
                for (let yy = sy; yy < Math.min(sy + sh, NH) && !tem; yy += 2) for (let xx = sx; xx < Math.min(sx + sw, NW); xx += 2) if (A[(yy * NW + xx) * 4 + 3] > 90) { tem = true; break; }
                if (!tem) continue;
                // espalhamento curto: para os lados e um pouco para cima, nunca além de ~22% da largura
                const lat = (Math.random() - 0.5) * w * (celular ? 0.32 : 0.45);
                blocos.push({ sx, sy, sw, sh, x: bx, y: by, ox: lat, oy: -Math.random() * h * 0.12, gira: (Math.random() - 0.5) * 1.4 });
              }
              return { im, x, y, w, h, blocos, atraso: ATRASO[i] ?? 0, disco };
            });
            desenhar();
          };
          const lim = (v: number) => Math.min(1, Math.max(0, v));
          const saida = (t: number) => 1 - Math.pow(1 - t, 3);
          const meio = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
          const desenhar = () => {
            const cw = box.clientWidth, ch = box.clientHeight;
            c2d.clearRect(0, 0, cw, ch);
            const pronto = prog >= 0.995;
            imgs.forEach((im) => (im.style.opacity = pronto ? "1" : "0"));
            discos.forEach((d) => (d.style.opacity = pronto ? "1" : "0"));
            if (pronto) return;
            for (const f of flores) {
              const q = lim((prog - f.atraso) / DUR);
              if (q <= 0) continue;
              // 1) círculo: nasce de um ponto e o contorno se desenha por cima
              if (f.disco) {
                const s = saida(lim(q / 0.4));
                c2d.fillStyle = corDisco;
                c2d.globalAlpha = s;
                c2d.beginPath(); c2d.arc(f.disco.cx, f.disco.cy, f.disco.r * (0.15 + 0.85 * s), 0, Math.PI * 2); c2d.fill();
                const arco = saida(lim((q - 0.05) / 0.45));
                const someAnel = 1 - lim((q - 0.75) / 0.25);
                if (arco > 0 && someAnel > 0) {
                  c2d.globalAlpha = 0.35 * someAnel;
                  c2d.strokeStyle = "rgba(255,255,255,0.9)"; c2d.lineWidth = 1;
                  c2d.beginPath(); c2d.arc(f.disco.cx, f.disco.cy, f.disco.r + 6, -Math.PI / 2, -Math.PI / 2 + arco * Math.PI * 2); c2d.stroke();
                }
              }
              // 2) a flor sobe de baixo
              const sobe = saida(lim((q - 0.08) / 0.5));
              const dy = (1 - sobe) * f.h * (celular ? 0.12 : 0.3);
              const surge = lim((q - 0.08) / 0.18);
              // 3) linha de montagem, de baixo para cima
              const a = meio(lim((q - 0.18) / 0.78));
              const linha = f.h * (1 - a); // em coordenadas da flor (0 = topo)
              c2d.globalAlpha = surge;
              if (linha < f.h) {
                const esc = f.im.naturalWidth / f.w;
                const ly = Math.max(0, linha);
                c2d.drawImage(f.im, 0, ly * esc, f.im.naturalWidth, (f.h - ly) * esc, f.x, f.y + dy + ly, f.w, f.h - ly);
              }
              const faixa = f.h * 0.38; // até onde, acima da linha, os pixels já aparecem chegando
              for (const b of f.blocos) {
                const dist = linha - (b.y + b.sh / (f.im.naturalWidth / f.w));
                if (dist < 0) continue; // já coberto pela imagem completa
                const t = dist / faixa;
                if (t >= 1) continue;
                const e = 1 - t; // 1 = encaixado
                const tam = 0.45 + 0.55 * e;
                const lado = (b.sw / (f.im.naturalWidth / f.w)) * tam;
                const x = f.x + b.x + b.ox * t * t + (b.sw / (f.im.naturalWidth / f.w) - lado) / 2;
                const y = f.y + dy + b.y + b.oy * t + (b.sh / (f.im.naturalWidth / f.w) - lado) / 2;
                c2d.globalAlpha = surge * Math.pow(e, 1.6);
                if (b.gira && t > 0.05) {
                  c2d.save(); c2d.translate(x + lado / 2, y + lado / 2); c2d.rotate(b.gira * t);
                  c2d.drawImage(f.im, b.sx, b.sy, b.sw, b.sh, -lado / 2, -lado / 2, lado, lado);
                  c2d.restore();
                } else c2d.drawImage(f.im, b.sx, b.sy, b.sw, b.sh, x, y, lado, lado);
              }
            }
            c2d.globalAlpha = 1;
          };
          const iniciar = () => {
            montar();
            const gatilho = ScrollTrigger.create({
              trigger: box, start: "center center", end: celular ? "+=110%" : "+=150%", pin: true, scrub: 0.5,
              onUpdate: (st) => { prog = st.progress; desenhar(); },
              onRefresh: (st) => { prog = st.progress; montar(); },
            });
            limpar.push(() => gatilho.kill(true));
          };
          Promise.all(imgs.map((im) => { im.loading = "eager"; return im.complete ? Promise.resolve() : new Promise((ok) => { im.addEventListener("load", ok, { once: true }); im.addEventListener("error", ok, { once: true }); }); })).then(() => { if (!cancelado) iniciar(); });
          limpar.push(() => { imgs.forEach((im) => (im.style.opacity = "")); discos.forEach((d) => (d.style.opacity = "")); });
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
