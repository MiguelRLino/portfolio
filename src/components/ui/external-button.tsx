import type { ReactNode } from "react";

interface ExternalButtonProps {
  href?: string;
  /** Dica exibida quando não há endereço. */
  unavailable: string;
  className?: string;
  children: ReactNode;
}

/** Link para outra janela ou, sem endereço, um botão desativado com a mesma aparência. */
export const ExternalButton = ({ href, unavailable, className = "xp-button", children }: ExternalButtonProps) =>
  href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <button type="button" disabled title={unavailable} className={className}>
      {children}
    </button>
  );
