import { AnimatePresence } from "framer-motion";
import { useCallback, useRef, useState } from "react";
import { StartMenu } from "@/components/start-menu/start-menu";
import { Icon } from "@/components/ui/icon";
import { useDismiss } from "@/hooks/use-dismiss";
import { SystemTray } from "./system-tray";
import { TaskList } from "./task-list";

export const Taskbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleDismiss = useCallback((reason: "outside" | "escape") => {
    setIsMenuOpen(false);
    if (reason === "escape") buttonRef.current?.focus();
  }, []);
  useDismiss(ref, isMenuOpen, handleDismiss);

  // O menu e o botão dividem o mesmo contêiner: clicar no botão não conta como "fora".
  return (
    <div ref={ref}>
      <AnimatePresence>{isMenuOpen && <StartMenu onClose={() => setIsMenuOpen(false)} />}</AnimatePresence>
      <footer className="taskbar">
        <button
          ref={buttonRef}
          type="button"
          className="start-button"
          aria-expanded={isMenuOpen}
          aria-haspopup="dialog"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          <Icon src="/icons/logo.svg" size={22} />
          Iniciar
        </button>
        <TaskList onSelect={() => setIsMenuOpen(false)} />
        <SystemTray />
      </footer>
    </div>
  );
};
