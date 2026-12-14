"use client";

import { AnimatePresence, MotionConfig } from "framer-motion";
import { useEffect } from "react";
import { Taskbar } from "@/components/taskbar/taskbar";
import { WindowManager } from "@/components/windows/window-manager";
import { DESKTOP_AREA_ID } from "@/lib/desktop";
import { handleExternalLinkClick } from "@/lib/external-window";
import { loadSettings, useSettingsStore } from "@/stores/settings-store";
import { useWindowStore } from "@/stores/window-store";
import { DesktopIcons } from "./desktop-icons";
import { Wallpaper } from "./wallpaper";
import { WelcomeBalloon } from "./welcome-balloon";

export const Desktop = () => {
  const reduceMotion = useSettingsStore((store) => store.reduceMotion);
  const showWelcome = useSettingsStore((store) => store.hydrated && !store.welcomeDismissed);
  const blur = useWindowStore((store) => store.blur);

  useEffect(() => {
    void loadSettings();
  }, []);

  return (
    <MotionConfig reducedMotion={reduceMotion ? "always" : "user"}>
      <div className="desktop" onClick={handleExternalLinkClick}>
        <Wallpaper />
        <main id={DESKTOP_AREA_ID} className="desktop-area">
          <div onPointerDown={blur}>
            <DesktopIcons />
          </div>
          <WindowManager />
        </main>
        <AnimatePresence>{showWelcome && <WelcomeBalloon />}</AnimatePresence>
        <Taskbar />
      </div>
    </MotionConfig>
  );
};
