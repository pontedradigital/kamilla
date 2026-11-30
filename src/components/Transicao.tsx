"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

/**
 * Transição entre páginas: ao clicar num link interno, a página some num véu escuro,
 * o logo da barra vai grande para o centro, a rota troca, e o logo "explode":
 * o véu ganha um furo no formato do logo que cresce até cobrir a tela,
 * então a página nova aparece saindo de dentro das letras. No fim o logo volta à barra.
 * Não roda com "reduzir movimento", com ?estatico, nem em clique com Ctrl/Cmd/nova aba.
 */
export default function Transicao() {
  const router = useRouter();
  const path = usePathname();
  const chegou = useRef<(() => void) | null>(null);

  // avisa a animação quando a rota nova já está na tela
  useEffect(() => {
    chegou.current?.();
    chegou.current = null;
  }, [path]);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("estatico")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ocupado = false;

    const clique = async (e: MouseEvent) => {
      if (ocupado || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname) return; // mesma página (âncoras, logo na home)
      const logo = document.querySelector<HTMLImageElement>("header a img");
      if (!logo) return;
      // captura no documento, antes do <Link> do Next: senão ele troca a página na hora
      e.preventDefault();
      e.stopPropagation();
      ocupado = true;
      document.querySelectorAll("header details[open]").forEach((d) => d.removeAttribute("open"));

      const { default: gsap } = await import("gsap");
      const r = logo.getBoundingClientRect();
      const camada = document.createElement("div");
      camada.className = "transicao";
      camada.setAttribute("aria-hidden", "true");
      const veu = document.createElement("div");
      veu.className = "veu";
      const copia = logo.cloneNode() as HTMLImageElement;
      camada.append(veu, copia);
      document.body.appendChild(camada);
      logo.style.visibility = "hidden";

      const vw = window.innerWidth, vh = window.innerHeight;
      const largura = Math.min(vw * (vw < 760 ? 0.72 : 0.42), 720); // tamanho do logo no centro
      const esc = largura / r.width;
      const cx = (vw - largura) / 2, cy = (vh - r.height * esc) / 2;

      // 1) a página sai (véu) e o logo vai grande para o centro.
      // Anima largura/altura/posição (não "scale"): o SVG é redesenhado nítido em cada quadro.
      // Com scale o navegador estica o logo pequeno da barra e ele fica borrado.
      gsap.set(copia, { left: r.left, top: r.top, width: r.width, height: r.height });
      const ida = gsap.timeline();
      ida.to(veu, { opacity: 1, duration: 0.45, ease: "power2.inOut" }, 0)
        .to(copia, { left: cx, top: cy, width: largura, height: r.height * esc, duration: 0.7, ease: "expo.inOut" }, 0);
      const trocou = new Promise<void>((ok) => { chegou.current = ok; });
      await ida;
      router.push(url.pathname + url.search + url.hash);
      await Promise.race([trocou, new Promise((ok) => setTimeout(ok, 4000))]);
      window.scrollTo(0, 0);
      await new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok)));

      // 2) estouro em laranja: um círculo terracota nasce do centro do logo e toma a tela,
      //    enquanto o logo cresce e some dentro dele (nunca ficam dois logos na tela).
      // 3) com a tela toda laranja, a página nova aparece abrindo do centro num círculo.
      const laranja = document.createElement("div");
      laranja.className = "estouro";
      camada.insertBefore(laranja, copia);
      const raio = Math.hypot(vw, vh) / 2 + 20; // cobre até os cantos
      const o = { r: 0, furo: 0 };
      const pintar = () => {
        laranja.style.clipPath = `circle(${o.r}px at 50% 50%)`;
        laranja.style.setProperty("--furo", `${o.furo}px`);
      };
      pintar();
      const volta = gsap.timeline({
        onComplete: () => {
          camada.remove();
          const novo = document.querySelector<HTMLImageElement>("header a img");
          if (novo) { novo.style.visibility = ""; gsap.fromTo(novo, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2)", clearProps: "all" }); }
          logo.style.visibility = "";
          ocupado = false;
        },
      });
      volta.to(copia, { width: largura * 1.8, height: r.height * esc * 1.8, left: cx - largura * 0.4, top: cy - r.height * esc * 0.4, opacity: 0, duration: 0.5, ease: "power2.in" }, 0)
        .to(o, { r: raio, duration: 0.6, ease: "expo.in", onUpdate: pintar }, 0.05)
        .set(veu, { opacity: 0 }, 0.66) // a tela já está toda laranja: o véu escuro sai por trás
        .to(o, { furo: raio + 40, duration: 0.75, ease: "expo.inOut", onUpdate: pintar }, 0.78);
    };

    document.addEventListener("click", clique, true);
    return () => document.removeEventListener("click", clique, true);
  }, [router]);

  return null;
}
