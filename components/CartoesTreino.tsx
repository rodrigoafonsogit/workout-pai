"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { treinos, type Treino } from "@/data/treinos";
import { resumoSessao } from "@/lib/registo";
import { diaCompleto, diaNumero, duracaoEstimada, gruposDe, temaClasse } from "@/lib/tema";
import { Chevron, IconeTreino, Info, Logo, Relogio } from "./Icones";

function proximoTreino(hoje: number): { treino: Treino; emDias: number } {
  let melhor = { treino: treinos[0], emDias: 8 };
  for (const t of treinos) {
    const emDias = (diaNumero[t.dia] - hoje + 7) % 7 || 7;
    if (emDias < melhor.emDias) melhor = { treino: t, emDias };
  }
  return melhor;
}

const quando = (emDias: number) => (emDias === 1 ? "amanhã" : `daqui a ${emDias} dias`);
const DIAS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const SIGLAS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

type Resumo = { concluidos: number; comecado: boolean };

export default function CartoesTreino() {
  // Calculado só no telemóvel (cliente), para usar a data certa e o progresso guardado.
  const [agora, setAgora] = useState<Date | null>(null);
  const [resumos, setResumos] = useState<Record<string, Resumo>>({});

  useEffect(() => {
    setAgora(new Date());
    const r: Record<string, Resumo> = {};
    for (const t of treinos) {
      r[t.slug] = resumoSessao(t.slug, Object.fromEntries(t.exercicios.map((e) => [e.id, e.series])));
    }
    setResumos(r);
  }, []);

  const diaHoje = agora?.getDay() ?? null;
  const treinoHoje = diaHoje === null ? undefined : treinos.find((t) => diaNumero[t.dia] === diaHoje);
  const proximo = diaHoje !== null && !treinoHoje ? proximoTreino(diaHoje) : null;
  const destaque = treinoHoje ?? proximo?.treino;

  // Semana de segunda a domingo, com os dias de treino assinalados.
  const semana = agora
    ? Array.from({ length: 7 }, (_, i) => {
        const d = new Date(agora);
        d.setDate(agora.getDate() - ((agora.getDay() + 6) % 7) + i);
        return { data: d, treino: treinos.find((t) => diaNumero[t.dia] === d.getDay()), hoje: i === (agora.getDay() + 6) % 7 };
      })
    : [];

  return (
    <>
      {/* Marca e data */}
      <div className="anim-entrar flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Logo className="h-9 w-9" />
          <span className="text-[17px] font-bold tracking-tight">Treino do Pai</span>
        </div>
        <span className="text-[15px] font-medium text-label-2">
          {agora && `${DIAS[agora.getDay()]}, ${agora.getDate()} ${MESES[agora.getMonth()]}`}
        </span>
      </div>

      <header className="anim-entrar mt-7">
        <h1 className="text-[34px] font-extrabold leading-tight tracking-tight">Olá! Vamos treinar?</h1>
        <p className="mt-1.5 min-h-[3.25rem] text-[19px] leading-snug text-label-2">
          {treinoHoje && (
            <>
              Hoje é dia de <strong className="text-label">{treinoHoje.titulo}</strong>. Carrega no botão verde para
              começar.
            </>
          )}
          {proximo && (
            <>
              Hoje é dia de descanso. O próximo treino é{" "}
              <strong className="text-label">{proximo.treino.titulo}</strong>, {quando(proximo.emDias)}.
            </>
          )}
        </p>
      </header>

      {/* Semana */}
      <section aria-label="Esta semana" className="anim-entrar mt-5 grid min-h-[76px] grid-cols-7 gap-1.5">
        {semana.map(({ data, treino, hoje }) => (
          <div
            key={data.toISOString()}
            className={`flex flex-col items-center justify-center rounded-[14px] py-2.5 ${
              hoje ? "bg-label text-bg" : treino ? "bg-card ring-1 ring-line" : ""
            }`}
          >
            <span className={`text-[12px] font-semibold ${hoje ? "opacity-75" : "text-label-2"}`}>
              {SIGLAS[data.getDay()]}
            </span>
            <span className="mt-0.5 text-[18px] font-bold tabular-nums leading-tight">{data.getDate()}</span>
            <span
              className={`${treino ? temaClasse[treino.slug] : ""} mt-1 h-1.5 w-1.5 rounded-full ${
                treino ? "bg-icone" : "bg-transparent"
              }`}
            />
          </div>
        ))}
      </section>

      {/* Treino em destaque */}
      {destaque && (
        <section className="anim-entrar mt-7">
          <h2 className="px-1 text-[15px] font-bold uppercase tracking-wider text-label-2">
            {treinoHoje ? "Treino de hoje" : `Próximo treino · ${proximo ? quando(proximo.emDias) : ""}`}
          </h2>
          <CartaoDestaque treino={destaque} resumo={resumos[destaque.slug]} />
        </section>
      )}

      {/* Plano semanal */}
      <section className="anim-entrar mt-8">
        <h2 className="px-1 text-[15px] font-bold uppercase tracking-wider text-label-2">Plano semanal</h2>
        <ul className="mt-2 overflow-hidden rounded-[20px] border border-line bg-card">
          {treinos.map((t, i) => {
            const r = resumos[t.slug];
            const emCurso = r?.comecado && r.concluidos < t.exercicios.length;
            return (
              <li key={t.slug} className={i > 0 ? "border-t border-line" : ""}>
                <Link
                  href={`/treino/${t.slug}`}
                  className={`${temaClasse[t.slug]} flex items-center gap-4 px-4 py-4 transition active:bg-fill`}
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-icone-soft text-icone">
                    <IconeTreino slug={t.slug} className="h-6 w-6" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[14px] font-semibold uppercase tracking-wide text-label-2">
                      {diaCompleto[t.dia]}
                    </span>
                    <span className="block truncate text-[20px] font-bold leading-tight">{t.titulo}</span>
                    <span className="block truncate text-[15px] text-label-2">
                      {emCurso
                        ? `Em curso · ${r.concluidos} de ${t.exercicios.length} feitos`
                        : `${t.exercicios.length} exercícios · ${duracaoEstimada(t.exercicios)} min`}
                    </span>
                  </span>
                  <Chevron className="h-5 w-5 shrink-0 text-label-3" />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <footer className="mt-10 flex flex-col items-center gap-1 text-center">
        <Link
          href="/sobre"
          className="flex h-11 items-center gap-1.5 rounded-full px-4 text-[15px] font-semibold text-label-2 active:bg-fill lg:hidden"
        >
          <Info className="h-[18px] w-[18px]" />
          Sobre este projeto
        </Link>
        <p className="text-[13px] text-label-3">Feito com carinho para o meu pai.</p>
      </footer>
    </>
  );
}

function CartaoDestaque({ treino: t, resumo: r }: { treino: Treino; resumo?: Resumo }) {
  const total = t.exercicios.length;
  const emCurso = r?.comecado && r.concluidos < total;
  return (
    <Link
      href={`/treino/${t.slug}`}
      className={`${temaClasse[t.slug]} mt-2 block overflow-hidden rounded-[24px] border-2 border-green-ring bg-card shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition active:scale-[0.98]`}
    >
      <div className="p-5">
        <div className="flex items-center gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[16px] bg-icone-soft text-icone">
            <IconeTreino slug={t.slug} className="h-7 w-7" />
          </span>
          <div className="min-w-0">
            <p className="text-[15px] font-semibold uppercase tracking-wide text-label-2">{diaCompleto[t.dia]}</p>
            <p className="text-[28px] font-extrabold leading-tight tracking-tight">{t.titulo}</p>
          </div>
        </div>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {gruposDe(t.exercicios).map((g) => (
            <li key={g} className="rounded-full bg-fill px-3 py-1 text-[15px] font-semibold text-label-2">
              {g}
            </li>
          ))}
        </ul>

        <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[17px] text-label-2">
          <span>
            <strong className="font-semibold text-label">{total}</strong> exercícios
          </span>
          <span className="flex items-center gap-1.5">
            <Relogio className="h-[18px] w-[18px]" />
            cerca de <strong className="font-semibold text-label">{duracaoEstimada(t.exercicios)} min</strong>
          </span>
        </p>

        {emCurso && (
          <div className="mt-4">
            <div className="flex gap-1" aria-hidden>
              {Array.from({ length: total }).map((_, i) => (
                <span key={i} className={`h-1.5 flex-1 rounded-full ${i < r.concluidos ? "bg-green" : "bg-fill-strong"}`} />
              ))}
            </div>
            <p className="mt-2 text-[16px] font-semibold text-green-text">
              {r.concluidos} de {total} exercícios feitos
            </p>
          </div>
        )}

        <span className="mt-5 flex h-[58px] items-center justify-center gap-2 rounded-[16px] bg-green text-[19px] font-bold text-on-green">
          {emCurso ? "Continuar treino" : "Começar treino"}
          <Chevron className="h-5 w-5" />
        </span>
      </div>
    </Link>
  );
}
