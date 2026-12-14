"use client";

import { useCallback, useRef, useState } from "react";
import { useDismiss } from "@/hooks/use-dismiss";
import { handleArrowNavigation } from "@/lib/arrow-navigation";

export interface Menu {
  label: string;
  items: { label: string; disabled?: boolean; onSelect: () => void }[];
}

export const MenuBar = ({ menus }: { menus: Menu[] }) => {
  const ref = useRef<HTMLElement>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const close = useCallback(() => setOpenMenu(null), []);
  useDismiss(ref, openMenu !== null, close);

  return (
    <nav ref={ref} className="menu-bar" aria-label="Menus" onKeyDown={handleArrowNavigation}>
      {menus.map(({ label, items }) => (
        <div key={label} className="relative">
          <button
            type="button"
            className="menu-bar-trigger"
            aria-expanded={openMenu === label}
            onClick={() => setOpenMenu(openMenu === label ? null : label)}
          >
            {label}
          </button>
          {openMenu === label && (
            <div className="menu-popup">
              {items.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className="menu-item"
                  disabled={item.disabled}
                  onClick={() => {
                    close();
                    item.onSelect();
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      ))}
    </nav>
  );
};
