import { Camara, Github, Grafico, Logo, Relogio, SetaExterna, Telemovel } from "./Icones";

export const REPOSITORIO = "https://github.com/rodrigoafonsogit/workout-pai";
const AUTOR = { nome: "Rodrigo", url: "https://github.com/rodrigoafonsogit" };

const funcionalidades = [
  {
    Icone: Camara,
    titulo: "Vídeos reais de cada exercício",
    texto: "Gravados no ginásio, cortados e comprimidos para abrirem depressa no telemóvel.",
  },
  {
    Icone: Grafico,
    titulo: "Registo de pesos",
    texto: "Guarda o peso de cada exercício e mostra o do último treino. Sem contas: fica tudo no telemóvel.",
  },
  {
    Icone: Relogio,
    titulo: "Temporizador de descanso",
    texto: "Contagem com vibração e som, que continua certa mesmo com o ecrã desligado.",
  },
  {
    Icone: Telemovel,
    titulo: "Desenhada para quem a usa",
    texto: "Letra e botões grandes, modo claro e escuro, e o treino do dia destacado automaticamente.",
  },
];

const stack = ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "PWA", "Vercel"];

/**
 * Apresentação do projeto. Aparece ao lado da app em ecrãs grandes (variante "painel")
 * e na página /sobre no telemóvel (variante "pagina").
 */
export default function SobreProjeto({ variante }: { variante: "painel" | "pagina" }) {
  const painel = variante === "painel";
  const sec = painel ? "text-white/65" : "text-label-2";
  const cartao = painel ? "bg-white/[0.06] ring-1 ring-white/10" : "bg-card border border-line";

  return (
    <div className={painel ? "text-white" : ""}>
      <div className="flex items-center gap-3">
        <Logo className="h-11 w-11" />
        <div>
          <p className="text-[20px] font-bold leading-tight tracking-tight">Treino do Pai</p>
          <p className={`text-[14px] ${sec}`}>Projeto pessoal · 2026</p>
        </div>
      </div>

      <h2 className={`mt-8 font-bold leading-[1.1] tracking-tight ${painel ? "text-[40px]" : "text-[32px]"}`}>
        Uma app de treino feita à medida para o meu pai.
      </h2>
      <p className={`mt-4 text-[17px] leading-relaxed ${sec}`}>
        Web app mobile-first que guia um plano semanal de três treinos. Cada exercício tem vídeos reais, séries
        para marcar, o peso usado da última vez e um temporizador de descanso. Instala-se no ecrã principal como uma
        app nativa e é usada todas as semanas no ginásio.
      </p>

      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {funcionalidades.map(({ Icone, titulo, texto }) => (
          <li key={titulo} className={`rounded-[18px] p-4 ${cartao}`}>
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-[10px] ${
                painel ? "bg-[#22c55e]/15 text-[#4ade80]" : "bg-green-soft text-green-text"
              }`}
            >
              <Icone className="h-5 w-5" />
            </span>
            <p className="mt-3 text-[16px] font-semibold leading-snug">{titulo}</p>
            <p className={`mt-1 text-[14px] leading-snug ${sec}`}>{texto}</p>
          </li>
        ))}
      </ul>

      <p className={`mt-8 text-[13px] font-semibold uppercase tracking-wider ${sec}`}>Tecnologias</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {stack.map((s) => (
          <li
            key={s}
            className={`rounded-full px-3 py-1.5 text-[14px] font-medium ${
              painel ? "bg-white/[0.08] text-white/85" : "bg-fill text-label"
            }`}
          >
            {s}
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a
          href={REPOSITORIO}
          target="_blank"
          rel="noreferrer"
          className={`inline-flex h-12 items-center gap-2 rounded-[14px] px-5 text-[16px] font-semibold transition ${
            painel ? "bg-white text-[#0c0f0d] hover:bg-white/90" : "bg-label text-bg active:opacity-80"
          }`}
        >
          <Github className="h-5 w-5" />
          Ver o código no GitHub
        </a>
        <a
          href={AUTOR.url}
          target="_blank"
          rel="noreferrer"
          className={`inline-flex h-12 items-center gap-1.5 rounded-[14px] px-4 text-[16px] font-medium transition ${
            painel ? "text-white/80 hover:text-white" : "text-label-2"
          }`}
        >
          Desenvolvido por {AUTOR.nome}
          <SetaExterna />
        </a>
      </div>
    </div>
  );
}
