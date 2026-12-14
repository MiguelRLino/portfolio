"use client";

import { AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import { applications } from "@/components/applications/registry";
import { getDesktopSize } from "@/lib/desktop";
import { useWindowStore } from "@/stores/window-store";
import { Window } from "./window";

export const WindowManager = () => {
  const windows = useWindowStore((store) => store.windows);
  const activeId = useWindowStore((store) => store.activeId);
  const fitTo = useWindowStore((store) => store.fitTo);

  useEffect(() => {
    const handleResize = () => fitTo(getDesktopSize());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [fitTo]);

  return (
    <AnimatePresence>
      {windows.map((state) => {
        const Application = applications[state.id];
        return (
          <Window key={state.id} state={state} isActive={activeId === state.id}>
            <Application />
          </Window>
        );
      })}
    </AnimatePresence>
  );
};
