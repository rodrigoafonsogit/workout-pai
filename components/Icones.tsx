type P = { className?: string };

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
};

export const Chevron = ({ className = "h-5 w-5" }: P) => (
  <svg {...base} strokeWidth={2.6} className={className}>
    <path d="M9 5l7 7-7 7" />
  </svg>
);

export const Voltar = ({ className = "h-6 w-6" }: P) => (
  <svg {...base} strokeWidth={2.6} className={className}>
    <path d="M15 5l-7 7 7 7" />
  </svg>
);

export const Visto = ({ className = "h-5 w-5" }: P) => (
  <svg {...base} strokeWidth={3} className={className}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export const Relogio = ({ className = "h-5 w-5" }: P) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="13" r="8" />
    <path d="M12 9v4l2.5 2.5M10 2h4" />
  </svg>
);

export const Repetir = ({ className = "h-5 w-5" }: P) => (
  <svg {...base} className={className}>
    <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" />
  </svg>
);

export const EcraInteiro = ({ className = "h-5 w-5" }: P) => (
  <svg {...base} className={className}>
    <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
  </svg>
);

export const Haltere = ({ className = "h-5 w-5" }: P) => (
  <svg {...base} className={className}>
    <path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11" />
  </svg>
);

export const Play = ({ className = "h-6 w-6" }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
    <path d="M8 5.5v13a1 1 0 001.5.86l10.5-6.5a1 1 0 000-1.72L9.5 4.64A1 1 0 008 5.5z" />
  </svg>
);

/** Ícone de cada treino: seta para cima (empurrar), para baixo (puxar), grelha (pernas e braços). */
export const IconeTreino = ({ slug, className = "h-6 w-6" }: P & { slug: "push" | "pull" | "misto" }) => (
  <svg {...base} strokeWidth={2.6} className={className}>
    {slug === "push" && <path d="M12 19V5M6 11l6-6 6 6" />}
    {slug === "pull" && <path d="M12 5v14M6 13l6 6 6-6" />}
    {slug === "misto" && <path d="M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z" />}
  </svg>
);

export const Github = ({ className = "h-5 w-5" }: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
    <path d="M12 .5a11.5 11.5 0 00-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 015.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0012 .5z" />
  </svg>
);

export const Camara = ({ className = "h-5 w-5" }: P) => (
  <svg {...base} className={className}>
    <rect x="3" y="6" width="13" height="12" rx="2.5" />
    <path d="M16 10.5l5-3v9l-5-3" />
  </svg>
);

export const Grafico = ({ className = "h-5 w-5" }: P) => (
  <svg {...base} className={className}>
    <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
  </svg>
);

export const Telemovel = ({ className = "h-5 w-5" }: P) => (
  <svg {...base} className={className}>
    <rect x="6" y="2.5" width="12" height="19" rx="3" />
    <path d="M10.5 18.5h3" />
  </svg>
);

export const Info = ({ className = "h-5 w-5" }: P) => (
  <svg {...base} className={className}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v6M12 7.5v.01" />
  </svg>
);

export const SetaExterna = ({ className = "h-4 w-4" }: P) => (
  <svg {...base} className={className}>
    <path d="M7 17L17 7M9 7h8v8" />
  </svg>
);

/** Marca da app: haltere branco num quadrado verde. */
export const Logo = ({ className = "h-9 w-9" }: P) => (
  <span
    className={`${className} inline-flex shrink-0 items-center justify-center rounded-[28%] bg-gradient-to-br from-[#22c55e] to-[#15803d] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]`}
    aria-hidden
  >
    <Haltere className="h-[58%] w-[58%]" />
  </span>
);
