import type { MouseEvent } from "react";

const MAX_WIDTH = 1280;
const MAX_HEIGHT = 800;

/** Abre o endereço em uma janela separada do navegador, centralizada. Retorna `false` se ela for bloqueada. */
export const openExternalWindow = (url: string) => {
  const { availWidth, availHeight } = window.screen;
  const width = Math.min(MAX_WIDTH, Math.round(availWidth * 0.9));
  const height = Math.min(MAX_HEIGHT, Math.round(availHeight * 0.85));
  const left = Math.round((availWidth - width) / 2);
  const top = Math.round((availHeight - height) / 2);

  // Sem "noopener" aqui: com ele o retorno é sempre null e não daria para saber se a janela foi bloqueada.
  const opened = window.open(url, "_blank", `popup,width=${width},height=${height},left=${left},top=${top}`);
  if (!opened) return false;
  opened.opener = null;
  return true;
};

/**
 * Trata, em um só lugar, o clique em qualquer link externo do site.
 * Os links mantêm href e target="_blank": se a janela for bloqueada, abrem em uma nova aba.
 */
export const handleExternalLinkClick = (event: MouseEvent<HTMLElement>) => {
  const link = (event.target as Element).closest<HTMLAnchorElement>('a[target="_blank"]');
  const hasModifier = event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;
  if (!link || hasModifier || event.defaultPrevented || !link.protocol.startsWith("http")) return;

  // O segundo clique de um clique duplo abriria uma janela repetida.
  const isRepeatedClick = event.detail > 1;
  if (isRepeatedClick || openExternalWindow(link.href)) event.preventDefault();
};
