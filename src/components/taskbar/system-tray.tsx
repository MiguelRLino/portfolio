import { Icon } from "@/components/ui/icon";
import { useClock } from "@/hooks/use-clock";
import { formatLongDate, formatTime } from "@/lib/format";
import { useSettingsStore } from "@/stores/settings-store";

const Clock = () => {
  const now = useClock();
  if (!now) return <span className="tray-clock">--:--</span>;
  return (
    <time className="tray-clock" dateTime={now.toISOString()} tabIndex={0}>
      {formatTime(now)}
      <span className="xp-tooltip">{formatLongDate(now)}</span>
    </time>
  );
};

export const SystemTray = () => {
  const isDismissed = useSettingsStore((store) => store.welcomeDismissed);
  const setDismissed = useSettingsStore((store) => store.setWelcomeDismissed);
  const label = isDismissed ? "Mostrar boas-vindas" : "Ocultar boas-vindas";

  return (
    <div className="tray" role="group" aria-label="Área de notificações">
      <button type="button" title={label} aria-label={label} onClick={() => setDismissed(!isDismissed)}>
        <Icon src="/icons/about.svg" />
      </button>
      <Clock />
    </div>
  );
};
