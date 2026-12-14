import { useSyncExternalStore } from "react";

const currentSecond = () => Math.floor(Date.now() / 1000);

const subscribe = (onTick: () => void) => {
  const timer = setInterval(onTick, 1000);
  return () => clearInterval(timer);
};

/** Hora atual, ou `null` no servidor, onde o fuso do visitante é desconhecido. */
export const useClock = () => {
  const second = useSyncExternalStore(subscribe, currentSecond, () => null);
  return second === null ? null : new Date(second * 1000);
};
