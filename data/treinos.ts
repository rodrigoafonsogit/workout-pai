/*
 * ===================================================================
 *  TREINOS DO PAI — é só este ficheiro que precisas de editar.
 * ===================================================================
 *
 *  ➕ ADICIONAR UM EXERCÍCIO
 *     Copia um bloco { ... } dentro de `exercicios` e muda os valores.
 *     - id:          único dentro do treino, sem espaços (ex.: "supino-plano")
 *     - nome:        o que aparece no ecrã
 *     - grupo:       (opcional) músculo principal: "Peito", "Costas", "Ombros",
 *                    "Bíceps", "Tríceps", "Pernas", "Gémeos" ou "Abdominais"
 *     - series:      número de séries (gera as bolinhas para marcar)
 *     - repeticoes:  texto livre: "10", "8-10", "30 seg", "até à falha"
 *     - descansoSeg: (opcional) segundos de descanso → ativa o temporizador
 *     - notas:       (opcional) dica curta
 *     - semPeso:     (opcional) true para exercícios sem carga (ex.: abdominais),
 *                    esconde o campo do peso
 *     - videos:      lista de vídeos (até 2), pode ficar vazia: []
 *     A ordem no ficheiro é a ordem no ecrã.
 *
 *  🎬 ADICIONAR UM VÍDEO
 *     { label: "Explicação", url: "..." }
 *     O `url` pode ser:
 *     - YouTube normal:   https://www.youtube.com/watch?v=XXXXXXXXXXX
 *     - YouTube curto:    https://youtu.be/XXXXXXXXXXX
 *     - YouTube Shorts:   https://www.youtube.com/shorts/XXXXXXXXXXX
 *       (vídeos "Não listados" funcionam e não aparecem em pesquisas)
 *     - Ficheiro .mp4 na pasta public/videos:  "/videos/supino.mp4"
 *       (ou qualquer link direto para um .mp4)
 *     - Imagem ou ilustração (.svg, .png, .jpg, .gif):  "/ilustracoes/abdominais.gif"
 *     Enquanto o URL tiver "SUBSTITUIR", aparece "Vídeo em breve".
 *
 *  ⚠️ O `id` é usado para guardar as séries e o peso no telemóvel.
 *     Se mudares o `id`, o peso do último treino desse exercício é esquecido.
 *     Exercícios com o mesmo `id` em treinos diferentes partilham o peso.
 * ===================================================================
 */

export type Video = { label: string; url: string };

export type Grupo = "Peito" | "Costas" | "Ombros" | "Bíceps" | "Tríceps" | "Pernas" | "Gémeos" | "Abdominais";

export type Exercicio = {
  id: string;
  nome: string;
  grupo?: Grupo;
  series: number;
  repeticoes: string;
  descansoSeg?: number;
  notas?: string;
  semPeso?: boolean;
  videos: Video[];
};

export type Treino = {
  slug: "push" | "pull" | "misto";
  dia: "Segunda" | "Quarta" | "Sexta";
  titulo: string;
  descricao?: string;
  exercicios: Exercicio[];
};

export const treinos: Treino[] = [
  // ───────────────────────── SEGUNDA — PUSH ─────────────────────────
  {
    slug: "push",
    dia: "Segunda",
    titulo: "Push",
    descricao: "Peito, ombros e tríceps",
    exercicios: [
      {
        id: "supino-maquina",
        nome: "Supino na máquina",
        grupo: "Peito",
        series: 4,
        repeticoes: "8-10",
        descansoSeg: 120,
        notas: "Costas bem apoiadas no banco. Empurra até quase esticar os braços e volta devagar.",
        videos: [{ label: "Explicação", url: "/videos/supino-maquina.mp4" }],
      },
      {
        id: "supino-halteres",
        nome: "Supino plano com halteres",
        grupo: "Peito",
        series: 3,
        repeticoes: "10-12",
        descansoSeg: 90,
        notas: "Cotovelos ligeiramente para dentro, não abertos a 90°. Controla a descida.",
        videos: [{ label: "Pai a fazer", url: "/videos/supino-halteres-pai.mp4" }],
      },
      {
        id: "peck-deck",
        nome: "Peck deck (aberturas na máquina)",
        grupo: "Peito",
        series: 3,
        repeticoes: "12",
        descansoSeg: 60,
        notas: "Costas encostadas, cotovelos ligeiramente fletidos. Junta à frente do peito e abre devagar.",
        videos: [{ label: "Explicação", url: "/videos/peck-deck.mp4" }],
      },
      {
        id: "press-ombros-maquina",
        nome: "Press de ombros na máquina",
        grupo: "Ombros",
        series: 3,
        repeticoes: "10-12",
        descansoSeg: 90,
        notas: "Costas encostadas. Não arquear a lombar nem trancar os cotovelos em cima.",
        videos: [
          { label: "Explicação", url: "/videos/press-ombros-maquina.mp4" },
          { label: "Pai a fazer", url: "/videos/press-ombros-maquina-pai.mp4" },
        ],
      },
      {
        id: "elevacoes-laterais",
        nome: "Elevações laterais",
        grupo: "Ombros",
        series: 3,
        repeticoes: "12-15",
        descansoSeg: 60,
        notas: "Peso leve. Sobe só até à altura dos ombros, sem balançar.",
        videos: [{ label: "Explicação", url: "https://youtu.be/SUBSTITUIR" }],
      },
      {
        id: "triceps-corda",
        nome: "Tríceps na polia",
        grupo: "Tríceps",
        series: 3,
        repeticoes: "12",
        descansoSeg: 60,
        notas: "Cotovelos colados ao corpo e parados. Estica os braços até baixo e sobe devagar.",
        videos: [
          { label: "Explicação", url: "/videos/triceps-polia.mp4" },
          { label: "Pai a fazer", url: "/videos/triceps-corda-pai.mp4" },
        ],
      },
    ],
  },

  // ───────────────────────── QUARTA — PULL ─────────────────────────
  {
    slug: "pull",
    dia: "Quarta",
    titulo: "Pull",
    descricao: "Costas e bíceps",
    exercicios: [
      {
        id: "puxada-frente",
        nome: "Puxada à frente na máquina",
        grupo: "Costas",
        series: 4,
        repeticoes: "10",
        descansoSeg: 90,
        notas: "Puxa até ao peito, peito para cima. Pensa em levar os cotovelos para baixo, não em puxar com os braços.",
        videos: [{ label: "Explicação", url: "/videos/puxada-frente.mp4" }],
      },
      {
        id: "remada-sentada-maquina",
        nome: "Remada sentada na máquina",
        grupo: "Costas",
        series: 4,
        repeticoes: "10-12",
        descansoSeg: 90,
        notas: "Peito encostado ao apoio. Aperta as omoplatas no fim e não balances o tronco.",
        videos: [{ label: "Explicação", url: "/videos/remada-sentada-maquina.mp4" }],
      },
      {
        id: "remada-baixa-polia",
        nome: "Remada baixa na polia",
        grupo: "Costas",
        series: 3,
        repeticoes: "10-12",
        descansoSeg: 90,
        notas: "Costas direitas e joelhos ligeiramente fletidos. Puxa até à barriga sem balançar o tronco.",
        videos: [{ label: "Explicação", url: "/videos/remada-baixa-polia.mp4" }],
      },
      {
        id: "deltoide-posterior",
        nome: "Peck deck invertido (ombro posterior)",
        grupo: "Ombros",
        series: 3,
        repeticoes: "12-15",
        descansoSeg: 60,
        notas: "Braços quase esticados. Abre até à linha dos ombros, sem dar balanço.",
        videos: [{ label: "Pai a fazer", url: "/videos/deltoide-posterior-pai.mp4" }],
      },
      {
        id: "curl-scott",
        nome: "Curl de bíceps na máquina Scott",
        grupo: "Bíceps",
        series: 3,
        repeticoes: "10-12",
        descansoSeg: 60,
        notas: "Braços bem apoiados. Desce devagar até quase esticar.",
        videos: [{ label: "Explicação", url: "/videos/curl-scott.mp4" }],
      },
    ],
  },

  // ──────────────────── SEXTA — PERNAS E BRAÇOS ────────────────────
  {
    slug: "misto",
    dia: "Sexta",
    titulo: "Pernas e braços",
    descricao: "Pernas, bíceps, tríceps e abdominais",
    exercicios: [
      {
        id: "hack-squat",
        nome: "Hack squat",
        grupo: "Pernas",
        series: 3,
        repeticoes: "10",
        descansoSeg: 120,
        notas: "Costas e cabeça bem encostadas. Pés à largura dos ombros. Desce até os joelhos fazerem 90° e empurra com os calcanhares, sem trancar os joelhos em cima.",
        videos: [{ label: "Pai a fazer", url: "/videos/hack-squat-pai.mp4" }],
      },
      {
        id: "cadeira-extensora",
        nome: "Cadeira extensora",
        grupo: "Pernas",
        series: 3,
        repeticoes: "12",
        descansoSeg: 60,
        notas: "Joelho alinhado com o eixo da máquina e o rolo logo acima do tornozelo. Estica as pernas, segura 1 segundo em cima e desce devagar.",
        videos: [{ label: "Pai a fazer", url: "/videos/cadeira-extensora-pai.mp4" }],
      },
      {
        id: "gemeos-prensa",
        nome: "Gémeos na prensa",
        grupo: "Gémeos",
        series: 3,
        repeticoes: "15",
        descansoSeg: 45,
        notas: "Só a ponta dos pés na plataforma, joelhos esticados mas sem trancar. Empurra o mais alto possível, pausa em cima e desce até sentir esticar.",
        videos: [{ label: "Pai a fazer", url: "/videos/gemeos-prensa-pai.mp4" }],
      },
      {
        id: "curl-halteres",
        nome: "Curl de bíceps com halteres",
        grupo: "Bíceps",
        series: 3,
        repeticoes: "10-12",
        descansoSeg: 60,
        notas: "Cotovelos parados junto ao corpo. Sobe sem balançar o tronco e desce devagar.",
        videos: [{ label: "Explicação", url: "/videos/curl-halteres.mp4" }],
      },
      {
        id: "triceps-corda",
        nome: "Tríceps na polia",
        grupo: "Tríceps",
        series: 3,
        repeticoes: "12",
        descansoSeg: 60,
        notas: "Cotovelos colados ao corpo e parados. Estica os braços até baixo e sobe devagar.",
        videos: [
          { label: "Explicação", url: "/videos/triceps-polia.mp4" },
          { label: "Pai a fazer", url: "/videos/triceps-corda-pai.mp4" },
        ],
      },
      {
        id: "abdominais",
        nome: "Abdominais (crunch)",
        grupo: "Abdominais",
        semPeso: true,
        series: 3,
        repeticoes: "15",
        descansoSeg: 45,
        notas: "Mãos atrás da cabeça sem puxar o pescoço. Sobe só os ombros, expira ao subir e desce devagar. Lombar sempre no chão.",
        videos: [{ label: "Como fazer", url: "/ilustracoes/abdominais.gif" }],
      },
    ],
  },
];

export function getTreino(slug: string): Treino | undefined {
  return treinos.find((t) => t.slug === slug);
}
