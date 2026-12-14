import type { KeyboardEvent } from "react";

const steps: Record<string, number> = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };

/** Move o foco com as setas entre os links e botões do contêiner. */
export const handleArrowNavigation = (event: KeyboardEvent<HTMLElement>) => {
  const items = [...event.currentTarget.querySelectorAll<HTMLElement>("a[href], button:not(:disabled)")];
  const current = items.indexOf(document.activeElement as HTMLElement);
  if (current === -1) return;
  const step = steps[event.key];
  const targets: Record<string, number> = { Home: 0, End: items.length - 1 };
  const next = step === undefined ? targets[event.key] : (current + step + items.length) % items.length;
  if (next === undefined) return;
  event.preventDefault();
  items[next]?.focus();
};
