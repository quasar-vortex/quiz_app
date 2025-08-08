export function uuid() {
  if (typeof crypto !== "undefined" && crypto.randomUUID)
    return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
export function now() {
  return Date.now();
}
export function dayMs(d: number) {
  return d * 24 * 60 * 60 * 1000;
}
export function schedule(card: Record<string, number>, correct: boolean) {
  const q = correct ? 5 : 2;
  const ease = Math.max(1.3, (card.ease ?? 2.5) + (correct ? 0.1 : -0.2));
  let reps = card.repetitions ?? 0;
  let interval = card.interval ?? 0;
  if (q < 3) {
    reps = 0;
    interval = 1;
  } else {
    reps = reps + 1;
    if (reps === 1) interval = 1;
    else if (reps === 2) interval = 6;
    else interval = Math.round(interval * ease);
  }
  const dueAt = now() + dayMs(interval);
  const lapses = (card.lapses ?? 0) + (correct ? 0 : 1);
  return { ...card, ease, repetitions: reps, interval, dueAt, lapses };
}
