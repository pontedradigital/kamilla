"use client";

import { useEffect } from "react";

/**
 * Fundo de partículas (fase 3 do motion): pontos ligados por linhas finas atrás de todo o site.
 * - A rolagem empurra as partículas (cada uma numa profundidade): rolar rápido estica, parar acalma.
 * - Quando a divisa entre duas seções passa pelo meio da tela, as partículas próximas são puxadas
 *   para uma linha horizontal e "costuram" uma seção na outra.
 * - A cor vai do creme ao terracota conforme se desce a página.
 * Opacidade baixa para nunca brigar com as imagens. Celular: menos partículas.
 * Não roda com "reduzir movimento" nem com ?estatico, e para quando a aba fica escondida.
 */
export default function Particulas() {
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has("estatico")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none;opacity:.85";
    document.body.appendChild(canvas);
    const c = canvas.getContext("2d")!;

    type P = { x: number; y: number; vx: number; vy: number; z: number };
    let W = 0, H = 0, dpr = 1, ps: P[] = [];
    let ligar = 130;
    const criar = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      canvas.width = W * dpr; canvas.height = H * dpr;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      const celular = W < 760;
      ligar = celular ? 95 : 140;
      const n = celular ? 30 : Math.round(Math.min(80, (W * H) / 18000));
      ps = Array.from({ length: n }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
        z: 0.3 + Math.random() * 0.7, // profundidade: as da frente andam mais com a rolagem
      }));
    };

    // divisas entre seções (em coordenadas da página), relidas de tempos em tempos e ao trocar de página
    let divisas: number[] = [];
    const lerDivisas = () => {
      const main = document.getElementById("conteudo");
      if (!main) { divisas = []; return; }
      divisas = Array.from(main.querySelectorAll<HTMLElement>(":scope > section, :scope > div, :scope section"))
        .map((el) => el.getBoundingClientRect().top + window.scrollY)
        .filter((y, i, a) => y > 200 && a.indexOf(y) === i);
    };

    let ultimoY = window.scrollY, vel = 0, raf = 0, tempo = 0;
    const cor = (t: number) => {
      // creme (#f0eced) → terracota (#d97157)
      const r = Math.round(240 + (217 - 240) * t), g = Math.round(236 + (113 - 236) * t), b = Math.round(237 + (87 - 237) * t);
      return `${r},${g},${b}`;
    };
    const quadro = () => {
      raf = requestAnimationFrame(quadro);
      tempo++;
      if (tempo % 90 === 0) lerDivisas();
      const sy = window.scrollY;
      const dy = sy - ultimoY; ultimoY = sy;
      vel += (dy - vel) * 0.15;
      const total = Math.max(1, document.documentElement.scrollHeight - H);
      const rgb = cor(Math.min(1, sy / total));
      // divisa mais perto do meio da tela: força da "costura"
      let linhaY = -1, forca = 0;
      for (const d of divisas) {
        const yTela = d - sy;
        const perto = Math.exp(-Math.pow((yTela - H / 2) / (H * 0.22), 2));
        if (perto > forca) { forca = perto; linhaY = yTela; }
      }
      c.clearRect(0, 0, W, H);
      for (const p of ps) {
        p.x += p.vx;
        p.y += p.vy - vel * p.z * 0.35;
        if (linhaY >= 0 && forca > 0.05) p.y += (linhaY - p.y) * 0.035 * forca * p.z;
        if (p.x < -20) p.x = W + 20; else if (p.x > W + 20) p.x = -20;
        if (p.y < -20) p.y = H + 20; else if (p.y > H + 20) p.y = -20;
      }
      const estica = 1 + Math.min(1.2, Math.abs(vel) / 30);
      const max = ligar * estica;
      c.lineWidth = 1;
      for (let i = 0; i < ps.length; i++) {
        const a = ps[i];
        for (let j = i + 1; j < ps.length; j++) {
          const b = ps[j];
          const dx = a.x - b.x, dyy = a.y - b.y;
          const d2 = dx * dx + dyy * dyy;
          if (d2 > max * max) continue;
          const al = (1 - Math.sqrt(d2) / max) * 0.34 * Math.min(a.z, b.z);
          c.strokeStyle = `rgba(${rgb},${al.toFixed(3)})`;
          c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke();
        }
      }
      for (const p of ps) {
        c.fillStyle = `rgba(${rgb},${(0.25 + 0.45 * p.z).toFixed(3)})`;
        c.beginPath(); c.arc(p.x, p.y, 0.8 + 1.4 * p.z, 0, Math.PI * 2); c.fill();
      }
    };

    const visivel = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) { ultimoY = window.scrollY; raf = requestAnimationFrame(quadro); }
    };
    let espera = 0;
    const redimensionar = () => { clearTimeout(espera); espera = window.setTimeout(() => { criar(); lerDivisas(); }, 200); };
    criar(); lerDivisas(); visivel();
    window.addEventListener("resize", redimensionar);
    document.addEventListener("visibilitychange", visivel);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", redimensionar);
      document.removeEventListener("visibilitychange", visivel);
      canvas.remove();
    };
  }, []);
  return null;
}
