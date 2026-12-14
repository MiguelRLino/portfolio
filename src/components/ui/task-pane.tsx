import type { ReactNode } from "react";

export const SidePanel = ({ label, children }: { label: string; children: ReactNode }) => (
  <aside className="side-panel" aria-label={label}>
    {children}
  </aside>
);

export const TaskPane = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="task-pane">
    <h2>{title}</h2>
    <div>{children}</div>
  </section>
);
