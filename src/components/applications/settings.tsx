import { wallpapers } from "@/data/wallpapers";
import { closeWindow } from "@/lib/actions";
import { useSettingsStore } from "@/stores/settings-store";

export const Settings = () => {
  const { wallpaper, reduceMotion, setWallpaper, setReduceMotion, reset } = useSettingsStore();

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-3">
      <fieldset className="xp-fieldset">
        <legend>Papel de parede</legend>
        <div className="flex flex-wrap gap-2">
          {wallpapers.map(({ id, name, src }) => (
            <button
              key={id}
              type="button"
              className="wallpaper-option"
              aria-pressed={wallpaper === id}
              onClick={() => setWallpaper(id)}
            >
              <span className="wallpaper-preview" style={src ? { backgroundImage: `url(${src})` } : undefined} />
              {name}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset className="xp-fieldset">
        <legend>Animações</legend>
        <input
          type="checkbox"
          id="reduce-motion"
          checked={reduceMotion}
          onChange={(event) => setReduceMotion(event.target.checked)}
        />
        <label htmlFor="reduce-motion">Reduzir movimento das janelas</label>
        <p className="mt-2 text-neutral-700">A preferência do seu sistema também é respeitada.</p>
      </fieldset>
      <p className="text-neutral-700">As escolhas ficam salvas somente neste navegador.</p>
      <div className="mt-auto flex justify-end gap-2">
        <button type="button" className="xp-button" onClick={reset}>
          Restaurar padrões
        </button>
        <button type="button" className="xp-button" onClick={() => closeWindow("settings")}>
          OK
        </button>
      </div>
    </div>
  );
};
