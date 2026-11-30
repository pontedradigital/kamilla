"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Fio de conexão (fase 3 do motion, no lugar das partículas): uma linha fina terracota
 * que se desenha com a rolagem e liga um título de seção ao seguinte.
 * Em cada título há um nó que acende quando o fio chega até ele. A ponta do fio brilha.
 * O fio passa por trás do conteúdo (z-index -1): some atrás das imagens e reaparece nos vãos.
 * Com "reduzir movimento" ou ?estatico, o fio aparece inteiro, parado.
 */
export default function Fio() {
  const path = usePathname();
  useEffect(() => {
    const parado = new URLSearchParams(window.location.search).has("estatico") || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("aria-hidden", "true");
    svg.style.cssText = "position:absolute;left:0;top:0;width:100%;pointer-events:none;z-index:-1;overflow:visible";
    document.body.appendChild(svg);

    const trilho = document.createElementNS(NS, "path"); // o caminho inteiro, quase invisível
    const fio = document.createElementNS(NS, "path"); // a parte já desenhada
    const ponta = document.createElementNS(NS, "circle");
    trilho.setAttribute("fill", "none"); trilho.setAttribute("stroke", "rgba(240,236,237,0.06)"); trilho.setAttribute("stroke-width", "1");
    fio.setAttribute("fill", "none"); fio.setAttribute("stroke", "#d97157"); fio.setAttribute("stroke-width", "1.25"); fio.setAttribute("stroke-linecap", "round");
    fio.style.filter = "drop-shadow(0 0 4px rgba(217,113,87,.55))";
    ponta.setAttribute("r", "3.5"); ponta.setAttribute("fill", "#f0eced");
    ponta.style.filter = "drop-shadow(0 0 6px #d97157) drop-shadow(0 0 14px rgba(217,113,87,.7))";
    svg.append(trilho, fio, ponta);

    type No = { el: SVGCircleElement; len: number };
    let nos: No[] = [];
    let amostras: { x: number; y: number; len: number }[] = [];
    let L = 0;

    const montar = () => {
      const main = document.getElementById("conteudo");
      nos.forEach((n) => n.el.remove()); nos = [];
      if (!main) return;
      svg.style.height = "0px"; // o próprio fio não pode segurar a altura da página
      const W = document.documentElement.clientWidth;
      const H = document.documentElement.scrollHeight;
      svg.style.height = `${H}px`;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const celular = W < 760;
      // âncoras: o h1 e cada h2 da página, de cima para baixo
      const titulos = Array.from(main.querySelectorAll<HTMLElement>("h1, h2")).filter((t) => t.offsetParent && t.getBoundingClientRect().height > 0);
      const pts = titulos.map((t) => {
        const r = t.getBoundingClientRect();
        return { x: Math.max(8, r.left - (celular ? 10 : 22)), y: r.top + window.scrollY + Math.min(r.height / 2, 40) };
      }).sort((a, b) => a.y - b.y).filter((p, i, a) => i === 0 || p.y - a[i - 1].y > 120);
      if (pts.length < 2) { fio.setAttribute("d", ""); trilho.setAttribute("d", ""); ponta.style.opacity = "0"; return; }
      // curva: sai do nó, abre para o lado direito no meio do caminho e volta ao nó seguinte
      // A curva é calculada aqui mesmo (Bézier cúbica), sem getPointAtLength:
      // pedir centenas de pontos ao navegador levava ~220 ms e travava a transição de página.
      let d = `M ${pts[0].x} ${pts[0].y}`;
      amostras = [{ x: pts[0].x, y: pts[0].y, len: 0 }];
      let acum = 0, maxY = pts[0].y;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i];
        const meio = (b.y - a.y);
        const largo = celular ? W - 14 : W * (i % 2 ? 0.93 : 0.78);
        // sai do nó para baixo (sem cruzar o próprio título) e só depois abre para o lado
        const c1 = { x: a.x, y: a.y + meio * 0.5 }, c2 = { x: largo, y: b.y - meio * 0.55 };
        d += ` C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${b.x} ${b.y}`;
        let px = a.x, py = a.y;
        for (let k = 1; k <= 48; k++) {
          const t = k / 48, u = 1 - t;
          const x = u * u * u * a.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * b.x;
          const y = u * u * u * a.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * b.y;
          acum += Math.hypot(x - px, y - py); px = x; py = y;
          if (y > maxY) { maxY = y; amostras.push({ x, y, len: acum }); }
        }
      }
      trilho.setAttribute("d", d); fio.setAttribute("d", d);
      L = acum;
      fio.setAttribute("pathLength", String(L)); // o tracejado usa o comprimento calculado aqui
      fio.style.strokeDasharray = `${L}`;
      // nós
      pts.forEach((p) => {
        const c = document.createElementNS(NS, "circle");
        c.setAttribute("cx", String(p.x)); c.setAttribute("cy", String(p.y)); c.setAttribute("r", "4.5");
        c.setAttribute("fill", "#130e12"); c.setAttribute("stroke", "rgba(240,236,237,.25)"); c.setAttribute("stroke-width", "1");
        c.style.transition = "fill .5s, stroke .5s, r .5s cubic-bezier(.34,1.56,.64,1)";
        svg.insertBefore(c, ponta);
        let len = 0;
        for (const a of amostras) if (a.y <= p.y) len = a.len;
        nos.push({ el: c, len });
      });
      atualizar();
    };

    const atualizar = () => {
      if (!L) return;
      let len = L;
      if (!parado) {
        const alvo = window.scrollY + window.innerHeight * 0.62;
        len = 0;
        for (const a of amostras) { if (a.y > alvo) break; len = a.len; }
      }
      fio.style.strokeDashoffset = `${L - len}`;
      let p = amostras[0];
      for (const a of amostras) { if (a.len > len) break; p = a; }
      ponta.setAttribute("cx", String(p.x)); ponta.setAttribute("cy", String(p.y));
      ponta.style.opacity = len > 0 && len < L - 1 ? "1" : "0";
      for (const n of nos) {
        const aceso = len >= n.len - 2;
        n.el.setAttribute("fill", aceso ? "#d97157" : "#130e12");
        n.el.setAttribute("stroke", aceso ? "#d97157" : "rgba(240,236,237,.25)");
        n.el.style.r = aceso ? "5.5" : "4.5";
      }
    };

    let raf = 0;
    const rolar = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(atualizar); };
    let espera = 0;
    const remontar = () => { clearTimeout(espera); espera = window.setTimeout(montar, 150); };
    // a página muda de altura quando o GSAP prende seções e quando imagens carregam
    const ro = new ResizeObserver(remontar);
    ro.observe(document.body);
    const t1 = window.setTimeout(montar, 300), t2 = window.setTimeout(montar, 1800);
    window.addEventListener("scroll", rolar, { passive: true });
    window.addEventListener("resize", remontar);
    return () => {
      clearTimeout(t1); clearTimeout(t2); clearTimeout(espera); cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", rolar);
      window.removeEventListener("resize", remontar);
      svg.remove();
    };
  }, [path]);
  return null;
}
