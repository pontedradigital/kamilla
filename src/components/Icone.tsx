/* Ícones orgânicos da marca (os mesmos do Figma, componentes "Ícone/…"), preenchidos com a cor do texto atual. */
const PETALA = "M22.5 22.5 C 21 12, 15 3, 8 3 C 3 3, 2 8, 3 12 C 5 19, 13 22, 22.5 22.5 Z";
const QUAD = "M2 22 L2 14 C 2 6, 6 2, 14 2 L22 2 L22 22 Z";
const QUAD2 = "M2 22 L2 10 C 2 5, 5 2, 10 2 C 18 2, 22 8, 22 22 Z";

export type NomeIcone = "produto" | "sistemas" | "direcao" | "web" | "branding" | "ia" | "flor" | "formacao" | "globo";

function Formas({ nome }: { nome: NomeIcone }) {
  switch (nome) {
    case "produto":
      return <path fillRule="evenodd" d="M15 3 H33 C37.5 3 40 5.5 40 10 V38 C40 42.5 37.5 45 33 45 H15 C10.5 45 8 42.5 8 38 V10 C8 5.5 10.5 3 15 3 Z M24 34.5 C22.3 34.5 21 35.8 21 37.5 C21 39.2 22.3 40.5 24 40.5 C25.7 40.5 27 39.2 27 37.5 C27 35.8 25.7 34.5 24 34.5 Z M18 8 C17 8 16.5 8.6 16.5 9.5 C16.5 10.4 17 11 18 11 H30 C31 11 31.5 10.4 31.5 9.5 C31.5 8.6 31 8 30 8 Z" />;
    case "sistemas":
      return <>{[0, 90, 180, 270].map((r, i) => <path key={r} d={i % 2 ? QUAD2 : QUAD} transform={`rotate(${r} 24 24)`} />)}</>;
    case "direcao":
      return (
        <>
          <path fillRule="evenodd" d="M2 24 C 9 11, 17 7, 24 7 C 31 7, 39 11, 46 24 C 39 37, 31 41, 24 41 C 17 41, 9 37, 2 24 Z M24 14.5 C 18.8 14.5 14.5 18.8 14.5 24 C 14.5 29.2 18.8 33.5 24 33.5 C 29.2 33.5 33.5 29.2 33.5 24 C 33.5 18.8 29.2 14.5 24 14.5 Z" />
          <circle cx="24" cy="24" r="5" />
        </>
      );
    case "web":
      return (
        <>
          <path fillRule="evenodd" d="M4 14 C4 7.5 7.5 4 14 4 H34 C40.5 4 44 7.5 44 14 V34 C44 40.5 40.5 44 34 44 H14 C7.5 44 4 40.5 4 34 Z M9.5 17 V33.5 C9.5 36.5 11.5 38.5 14.5 38.5 H33.5 C36.5 38.5 38.5 36.5 38.5 33.5 V17 Z" />
          <circle cx="11" cy="10.5" r="2" />
          <circle cx="17" cy="10.5" r="2" />
        </>
      );
    case "branding":
      return <path fillRule="evenodd" d="M5 9 C5 6.5 6.5 5 9 5 H23 C24.5 5 25.6 5.5 26.6 6.5 L42.5 22.4 C44.5 24.4 44.5 27.3 42.5 29.3 L29.3 42.5 C27.3 44.5 24.4 44.5 22.4 42.5 L6.5 26.6 C5.5 25.6 5 24.5 5 23 Z M15.5 11.5 C13.3 11.5 11.5 13.3 11.5 15.5 C11.5 17.7 13.3 19.5 15.5 19.5 C17.7 19.5 19.5 17.7 19.5 15.5 C19.5 13.3 17.7 11.5 15.5 11.5 Z" />;
    case "ia":
      return (
        <>
          <path d="M20 4 C 20 17, 23 20, 36 22 C 23 24, 20 27, 20 40 C 20 27, 17 24, 4 22 C 17 20, 20 17, 20 4 Z" />
          <path d="M38 28 C 38 34, 39.5 35.5 45 36.5 C 39.5 37.5 38 39, 38 45 C 38 39, 36.5 37.5 31 36.5 C 36.5 35.5 38 34, 38 28 Z" />
          <path d="M38 2 C 38 6, 39 7, 43 7.5 C 39 8, 38 9, 38 13 C 38 9, 37 8, 33 7.5 C 37 7, 38 6, 38 2 Z" />
        </>
      );
    case "flor":
      return <>{[0, 90, 180, 270].map((r) => <path key={r} d={PETALA} transform={`rotate(${r} 24 24)`} />)}</>;
    case "formacao":
      return (
        <>
          <path d="M24 6 C 25.6 6, 27.1 6.5, 28.6 7.3 L 43 14.6 C 46 16.1, 46 18.9, 43 20.4 L 28.6 27.7 C 25.7 29.2, 22.3 29.2, 19.4 27.7 L 5 20.4 C 2 18.9, 2 16.1, 5 14.6 L 19.4 7.3 C 20.9 6.5, 22.4 6, 24 6 Z" />
          <path d="M11.5 26.6 L 18.2 30 C 21.9 31.9, 26.1 31.9, 29.8 30 L 36.5 26.6 L 36.5 34 C 36.5 40.5, 11.5 40.5, 11.5 34 Z" />
          <rect x="39.6" y="18.5" width="3" height="15" rx="1.5" />
          <path d="M41.1 31.5 C 44 31.5, 45.2 34.5, 44.6 37.5 C 44.1 40, 42.6 41.5, 41.1 41.5 C 39.6 41.5, 38.1 40, 37.6 37.5 C 37 34.5, 38.2 31.5, 41.1 31.5 Z" />
        </>
      );
    case "globo":
      return <path fillRule="evenodd" d="M24 3 C 35.6 3, 45 12.4, 45 24 C 45 35.6, 35.6 45, 24 45 C 12.4 45, 3 35.6, 3 24 C 3 12.4, 12.4 3, 24 3 Z M24 8 C 20 12, 18 17.5, 18 24 C 18 30.5, 20 36, 24 40 C 28 36, 30 30.5, 30 24 C 30 17.5, 28 12, 24 8 Z M8.5 21.5 H39.5 V26.5 H8.5 Z" />;
  }
}

export default function Icone({ nome, tamanho = 40, className }: { nome: NomeIcone; tamanho?: number; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" width={tamanho} height={tamanho} fill="currentColor" aria-hidden="true" focusable="false" className={className}>
      <Formas nome={nome} />
    </svg>
  );
}
