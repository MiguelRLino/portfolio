import { Icon } from "@/components/ui/icon";
import { apps } from "@/data/apps";
import { useWindowStore } from "@/stores/window-store";
import type { AppId } from "@/types";

export const TaskList = ({ onSelect }: { onSelect: () => void }) => {
  const windows = useWindowStore((store) => store.windows);
  const activeId = useWindowStore((store) => store.activeId);
  const focus = useWindowStore((store) => store.focus);
  const minimize = useWindowStore((store) => store.minimize);

  const handleClick = (id: AppId) => {
    onSelect();
    if (id === activeId) minimize(id);
    else focus(id);
  };

  return (
    <nav className="task-list" aria-label="Janelas abertas">
      {windows.map(({ id }) => (
        <button
          key={id}
          type="button"
          className="task-button"
          title={apps[id].title}
          aria-label={apps[id].title}
          aria-pressed={id === activeId}
          onClick={() => handleClick(id)}
        >
          <Icon src={apps[id].icon} />
          <span>{apps[id].title}</span>
        </button>
      ))}
    </nav>
  );
};
