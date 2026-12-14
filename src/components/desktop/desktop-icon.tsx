import { Icon } from "@/components/ui/icon";
import type { AppId } from "@/types";

interface DesktopIconProps {
  icon: string;
  label: string;
  tooltip: string;
  /** Com endereço, o ícone é um link para uma nova janela; sem ele, usa `onOpen`. */
  href?: string;
  onOpen?: () => void;
  isShortcut?: boolean;
  appId?: AppId;
}

export const DesktopIcon = ({ icon, label, tooltip, href, onOpen, isShortcut, appId }: DesktopIconProps) => {
  const content = (
    <>
      <span className="desktop-icon-image">
        <Icon src={icon} size={48} className="size-full" />
        {isShortcut && <Icon src="/icons/shortcut.svg" size={13} className="shortcut-arrow" />}
      </span>
      <span className="desktop-icon-label">{label}</span>
    </>
  );

  return href ? (
    <a className="desktop-icon" href={href} target="_blank" rel="noopener noreferrer" title={tooltip} draggable={false}>
      {content}
    </a>
  ) : (
    <button type="button" className="desktop-icon" title={tooltip} onClick={onOpen} data-app-icon={appId}>
      {content}
    </button>
  );
};
