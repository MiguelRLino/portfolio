import { motion } from "framer-motion";
import { Icon } from "@/components/ui/icon";
import { openApp } from "@/lib/actions";
import { displayName } from "@/lib/site";
import { useSettingsStore } from "@/stores/settings-store";
import type { AppId } from "@/types";

const links: { id: AppId; label: string }[] = [
  { id: "resume", label: "Ver currículo" },
  { id: "projects", label: "Ver projetos" },
  { id: "contact", label: "Entrar em contato" },
];

export const WelcomeBalloon = () => {
  const setDismissed = useSettingsStore((store) => store.setWelcomeDismissed);

  return (
    <motion.aside
      className="balloon"
      aria-label="Boas-vindas"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="mb-1.5 flex items-center gap-2">
        <Icon src="/icons/about.svg" size={18} />
        <strong className="flex-1">Portfólio de {displayName}</strong>
        <button type="button" className="xp-button min-h-5 min-w-5 p-0" aria-label="Fechar aviso" onClick={() => setDismissed(true)}>
          ×
        </button>
      </div>
      <p className="mb-1">Um clique abre cada ícone. Se preferir, vá direto ao ponto:</p>
      <ul className="flex flex-wrap gap-x-4">
        {links.map(({ id, label }) => (
          <li key={id}>
            <button type="button" className="pane-item underline" onClick={() => openApp(id)}>
              {label}
            </button>
          </li>
        ))}
      </ul>
    </motion.aside>
  );
};
