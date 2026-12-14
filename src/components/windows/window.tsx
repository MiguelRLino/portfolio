"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";
import { Rnd } from "react-rnd";
import { Icon } from "@/components/ui/icon";
import { apps } from "@/data/apps";
import { useIsMobile } from "@/hooks/use-media-query";
import { useWindowStore, type WindowState } from "@/stores/window-store";
import { WindowControls } from "./window-controls";

const FULL_SIZE = { width: "100%", height: "100%" };
const ORIGIN = { x: 0, y: 0 };

const visible = { opacity: 1, scale: 1, y: 0 };
const hidden = { opacity: 0, scale: 0.92, y: 60 };
const closed = { opacity: 0, scale: 0.97 };

interface WindowProps {
  state: WindowState;
  isActive: boolean;
  children: ReactNode;
}

export const Window = ({ state, isActive, children }: WindowProps) => {
  const { id, x, y, width, height, zIndex, minimized, maximized } = state;
  const { title, icon, minWidth, minHeight } = apps[id];
  const isMobile = useIsMobile();
  const isFull = maximized || isMobile;
  const ref = useRef<HTMLElement>(null);
  const focus = useWindowStore((store) => store.focus);
  const setBounds = useWindowStore((store) => store.setBounds);
  const toggleMaximize = useWindowStore((store) => store.toggleMaximize);
  const titleId = `window-title-${id}`;

  useEffect(() => {
    const element = ref.current;
    if (isActive && element && !element.contains(document.activeElement)) element.focus({ preventScroll: true });
  }, [isActive]);

  return (
    <Rnd
      position={isFull ? ORIGIN : { x, y }}
      size={isFull ? FULL_SIZE : { width, height }}
      minWidth={isFull ? undefined : minWidth}
      minHeight={isFull ? undefined : minHeight}
      bounds="parent"
      dragHandleClassName="xp-title-bar"
      cancel=".xp-title-controls"
      disableDragging={isFull}
      enableResizing={!isFull}
      style={{ zIndex, pointerEvents: minimized ? "none" : "auto", cursor: "inherit" }}
      onDragStop={(_event, data) => setBounds(id, { x: data.x, y: data.y })}
      onResizeStop={(_event, _direction, element, _delta, position) =>
        setBounds(id, { width: element.offsetWidth, height: element.offsetHeight, ...position })
      }
    >
      <motion.section
        ref={ref}
        role="dialog"
        aria-labelledby={titleId}
        tabIndex={-1}
        inert={minimized}
        className="xp-window"
        data-active={isActive}
        data-maximized={isFull}
        initial={closed}
        animate={minimized ? hidden : visible}
        exit={closed}
        transition={{ duration: 0.14, ease: "easeOut" }}
        onPointerDownCapture={() => focus(id)}
        onFocusCapture={() => focus(id)}
      >
        <header className="xp-title-bar" onDoubleClick={() => !isMobile && toggleMaximize(id)}>
          <Icon src={icon} />
          <h2 id={titleId} className="xp-title-text">
            {title}
          </h2>
          <WindowControls id={id} title={title} maximized={maximized} canMaximize={!isMobile} />
        </header>
        <div className="xp-window-body">{children}</div>
      </motion.section>
    </Rnd>
  );
};
