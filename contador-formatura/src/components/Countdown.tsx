import { useEffect, useState } from "react";

import { SEMESTER_END, getRemaining, pad, type Remaining } from "@/lib/countdown";

const targetLabel = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "America/Sao_Paulo",
}).format(SEMESTER_END);

function Unit({ value, label, accent }: { value: string; label: string; accent?: boolean }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card px-3 py-6 text-center shadow-tile sm:py-10">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-background" aria-hidden />
      <div
        className={`font-mono text-5xl font-bold tabular-nums leading-none sm:text-7xl lg:text-8xl ${
          accent ? "text-accent text-glow-accent" : "text-primary text-glow"
        }`}
      >
        {value}
      </div>
      <div className="mt-4 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground sm:text-xs">
        {label}
      </div>
    </div>
  );
}

export function Countdown() {
  // Começa vazio: o horário só existe no navegador, então o servidor mostra "--".
  const [remaining, setRemaining] = useState<Remaining | null>(null);

  useEffect(() => {
    const tick = () => setRemaining(getRemaining(SEMESTER_END, new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const show = (n: number | undefined) => (n === undefined ? "--" : pad(n));
  const secondsProgress = remaining ? ((60 - remaining.seconds) / 60) * 100 : 0;

  return (
    <main className="grid-paper relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 py-16">
      <div className="orb pointer-events-none absolute -top-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full" aria-hidden />

      <div className="relative w-full max-w-5xl">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
          <span className="size-2 animate-pulse rounded-full bg-primary" aria-hidden />
          contador-formatura
        </p>

        <h1 className="font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          {remaining?.done ? (
            <>
              O semestre <span className="text-primary">acabou!</span>
            </>
          ) : (
            <>
              Falta pouco para o <span className="text-primary">fim do semestre</span>
            </>
          )}
        </h1>

        <div
          className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4"
          role="timer"
          aria-label="Tempo restante até o fim do semestre"
          data-testid="countdown"
        >
          <Unit value={show(remaining?.days)} label="Dias" />
          <Unit value={show(remaining?.hours)} label="Horas" />
          <Unit value={show(remaining?.minutes)} label="Minutos" />
          <Unit value={show(remaining?.seconds)} label="Segundos" accent />
        </div>

        <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-secondary" aria-hidden>
          <div
            className="h-full rounded-full bg-accent transition-[width] duration-1000 ease-linear"
            style={{ width: `${secondsProgress}%` }}
          />
        </div>

        <p className="mt-6 font-mono text-sm text-muted-foreground">
          Fim do semestre: <span className="text-foreground">{targetLabel}</span> (horário de Brasília)
        </p>
      </div>
    </main>
  );
}
