import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { ExternalButton } from "@/components/ui/external-button";
import { Icon } from "@/components/ui/icon";
import { ProfilePhoto } from "@/components/ui/profile-photo";
import { apps } from "@/data/apps";
import { getSocial } from "@/data/socials";
import { openApp } from "@/lib/actions";
import { handleArrowNavigation } from "@/lib/arrow-navigation";
import { displayName } from "@/lib/site";
import { useWindowStore } from "@/stores/window-store";
import type { AppId, SocialId } from "@/types";

const mainApps: AppId[] = ["resume", "projects", "skills", "terminal", "contact"];
const socialLinks: SocialId[] = ["github", "linkedin"];

export const StartMenu = ({ onClose }: { onClose: () => void }) => {
  const ref = useRef<HTMLDivElement>(null);
  const hasWindows = useWindowStore((store) => store.windows.length > 0);
  const closeAll = useWindowStore((store) => store.closeAll);

  useEffect(() => {
    ref.current?.querySelector<HTMLElement>(".start-menu-item")?.focus();
  }, []);

  const handleOpen = (id: AppId) => {
    onClose();
    openApp(id);
  };

  const handleCloseAll = () => {
    onClose();
    closeAll();
  };

  const renderApp = (id: AppId, size: number, showDescription = false) => (
    <button key={id} type="button" className="start-menu-item" onClick={() => handleOpen(id)}>
      <Icon src={apps[id].icon} size={size} />
      <span>
        <strong>{apps[id].title}</strong>
        {showDescription && <small>{apps[id].description}</small>}
      </span>
    </button>
  );

  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-label="Menu Iniciar"
      className="start-menu"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.12 }}
      onKeyDown={handleArrowNavigation}
    >
      <header className="start-menu-header">
        <ProfilePhoto size={48} />
        {displayName}
      </header>
      <div className="start-menu-columns">
        <div className="start-menu-left">{mainApps.map((id) => renderApp(id, 32, true))}</div>
        <div className="start-menu-right">
          {renderApp("about-me", 24)}
          <hr className="start-menu-separator" />
          {socialLinks.map(getSocial).map(({ id, label, icon, url }) => (
            <ExternalButton key={id} href={url} unavailable={`${label} ainda não configurado`} className="start-menu-item">
              <Icon src={icon} size={24} />
              {label}
            </ExternalButton>
          ))}
          <hr className="start-menu-separator" />
          {renderApp("settings", 24)}
          {renderApp("about-site", 24)}
        </div>
      </div>
      <footer className="start-menu-footer">
        <button type="button" disabled={!hasWindows} onClick={handleCloseAll}>
          Fechar todas as janelas
        </button>
      </footer>
    </motion.div>
  );
};
