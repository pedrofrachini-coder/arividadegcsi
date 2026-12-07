// Data e hora do fim do semestre (horário de Brasília). Troque aqui para mudar o alvo.
export const SEMESTER_END = new Date("2026-12-18T18:00:00-03:00");

export type Remaining = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
};

export function getRemaining(target: Date, now: Date): Remaining {
  const diff = target.getTime() - now.getTime();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  const total = Math.floor(diff / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    done: false,
  };
}

export function pad(value: number): string {
  return String(value).padStart(2, "0");
}
