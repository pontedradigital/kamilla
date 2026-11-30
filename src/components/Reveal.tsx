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
        // Flores: a parte em foto fica parada; só os pixels (lado quadriculado) entram, grandes e de fora,
        // e se encaixam conforme a rolagem. A seção fica presa na tela (pin) até a flor completar.
        document.querySelectorAll<HTMLElement>("[data-pixel-flores]").forEach((box) => {
          const imgs = Array.from(box.querySelectorAll<HTMLImageElement>("img")).filter((im) => im.offsetWidth > 0);
          if (!imgs.length) return;
          const canvas = document.createElement("canvas");
          canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2";
          box.appendChild(canvas);
          limpar.push(() => canvas.remove());
          const c2d = canvas.getContext("2d")!;
          // separa cada imagem em "foto" (sólida) e "pixels" (quadradinhos com vão transparente)
          type Fl = { im: HTMLImageElement; foto: HTMLCanvasElement; pix: HTMLCanvasElement };
          const flores: Fl[] = [];
          const separar = (im: HTMLImageElement): Fl => {
            const W = im.naturalWidth, H = im.naturalHeight;
            const src = document.createElement("canvas"); src.width = W; src.height = H;
            const sc = src.getContext("2d", { willReadFrequently: true })!;
            sc.drawImage(im, 0, 0);
            const d = sc.getImageData(0, 0, W, H);
            const A = d.data;
            const S = new Uint32Array((W + 1) * (H + 1)); // soma dos transparentes
            for (let y = 0; y < H; y++) { let lin = 0; for (let x = 0; x < W; x++) { lin += A[(y * W + x) * 4 + 3] < 128 ? 1 : 0; S[(y + 1) * (W + 1) + x + 1] = S[y * (W + 1) + x + 1] + lin; } }
            const R = 5;
            const fotoD = sc.createImageData(W, H), pixD = sc.createImageData(W, H);
            for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
              const k = (y * W + x) * 4;
              if (A[k + 3] < 8) continue;
              const x0 = Math.max(0, x - R), x1 = Math.min(W, x + R + 1), y0 = Math.max(0, y - R), y1 = Math.min(H, y + R + 1);
              const vazio = S[y1 * (W + 1) + x1] - S[y0 * (W + 1) + x1] - S[y1 * (W + 1) + x0] + S[y0 * (W + 1) + x0];
              const alvo = vazio / ((x1 - x0) * (y1 - y0)) > 0.12 ? pixD : fotoD;
              alvo.data[k] = A[k]; alvo.data[k + 1] = A[k + 1]; alvo.data[k + 2] = A[k + 2]; alvo.data[k + 3] = A[k + 3];
            }
            const foto = document.createElement("canvas"); foto.width = W; foto.height = H; foto.getContext("2d")!.putImageData(fotoD, 0, 0);
            const pix = document.createElement("canvas"); pix.width = W; pix.height = H; pix.getContext("2d")!.putImageData(pixD, 0, 0);
            return { im, foto, pix };
          };
          type Pt = { f: Fl; sx: number; sy: number; sw: number; sh: number; x: number; y: number; w: number; h: number; d: number };
          let pts: Pt[] = [];
          let rects: { f: Fl; x: number; y: number; w: number; h: number }[] = [];
          let prog = 0;
          const montar = () => {
            const r = box.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = r.width * dpr; canvas.height = r.height * dpr;
            c2d.setTransform(dpr, 0, 0, dpr, 0, 0);
            const lado = Math.max(8, Math.round(r.width / 140)); // tamanho de cada bloco que voa, em px de tela
            pts = []; rects = [];
            flores.forEach((f) => {
              const ir = f.im.getBoundingClientRect();
              const x0 = ir.left - r.left, y0 = ir.top - r.top;
              rects.push({ f, x: x0, y: y0, w: ir.width, h: ir.height });
              const esc = f.im.naturalWidth / ir.width;
              const pc = f.pix.getContext("2d", { willReadFrequently: true })!;
              const dados = pc.getImageData(0, 0, f.pix.width, f.pix.height).data;
              for (let y = 0; y < ir.height; y += lado) for (let x = 0; x < ir.width; x += lado) {
                const sx = Math.floor(x * esc), sy = Math.floor(y * esc), sw = Math.ceil(lado * esc), sh = Math.ceil(lado * esc);
                let tem = false;
                for (let yy = sy; yy < Math.min(sy + sh, f.pix.height) && !tem; yy += 2) for (let xx = sx; xx < Math.min(sx + sw, f.pix.width); xx += 2) if (dados[(yy * f.pix.width + xx) * 4 + 3] > 100) { tem = true; break; }
                if (tem) pts.push({ f, sx, sy, sw, sh, x: x0 + x, y: y0 + y, w: lado, h: lado, d: Math.random() });
              }
            });
            desenhar();
          };
          const desenhar = () => {
            const cw = box.clientWidth, ch = box.clientHeight;
            c2d.clearRect(0, 0, cw, ch);
            const pronto = prog >= 0.999;
            imgs.forEach((im) => (im.style.opacity = pronto ? "1" : "0"));
            if (pronto) return;
            rects.forEach((q) => c2d.drawImage(q.f.foto, q.x, q.y, q.w, q.h)); // a parte em foto já está lá
            const cx = cw / 2, cy = ch / 2;
            for (const p of pts) {
              const q = Math.min(1, Math.max(0, (prog - p.d * 0.45) / 0.55));
              if (q <= 0) continue;
              const e = 1 - Math.pow(1 - q, 3);
              const zoom = 1 + 6 * (1 - e);
              const tam = 1 + 4 * (1 - e);
              const w = p.w * tam, h = p.h * tam;
              const x = cx + (p.x + p.w / 2 - cx) * zoom - w / 2, y = cy + (p.y + p.h / 2 - cy) * zoom - h / 2;
              if (x > cw || y > ch || x + w < 0 || y + h < 0) continue;
              c2d.globalAlpha = Math.min(1, q * 2.5);
              c2d.drawImage(p.f.pix, p.sx, p.sy, p.sw, p.sh, x, y, w, h);
            }
            c2d.globalAlpha = 1;
          };
          const iniciar = () => {
            imgs.forEach((im) => { try { flores.push(separar(im)); } catch { /* imagem de outra origem */ } });
            if (!flores.length) return;
            montar();
            const gatilho = ScrollTrigger.create({
              trigger: box, start: "center center", end: "+=130%", pin: true, scrub: 0.5,
              onUpdate: (st) => { prog = st.progress; desenhar(); },
              onRefresh: (st) => { prog = st.progress; montar(); },
            });
            limpar.push(() => gatilho.kill(true));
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
