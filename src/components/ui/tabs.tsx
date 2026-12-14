"use client";

import { useId, useState, type ReactNode } from "react";
import { handleArrowNavigation } from "@/lib/arrow-navigation";

interface Tab {
  label: string;
  content: ReactNode;
}

export const Tabs = ({ label, tabs }: { label: string; tabs: Tab[] }) => {
  const id = useId();
  const [selected, setSelected] = useState(0);

  return (
    <div className="xp-tabs">
      <menu role="tablist" aria-label={label} onKeyDown={handleArrowNavigation}>
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={selected === index}
            aria-controls={`${id}-panel`}
            tabIndex={selected === index ? 0 : -1}
            onFocus={() => setSelected(index)}
            onClick={() => setSelected(index)}
          >
            {tab.label}
          </button>
        ))}
      </menu>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${selected}`} tabIndex={0}>
        {tabs[selected]?.content}
      </div>
    </div>
  );
};
