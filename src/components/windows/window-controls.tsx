import { closeWindow } from "@/lib/actions";
import { useWindowStore } from "@/stores/window-store";
import type { AppId } from "@/types";

const glyphs = {
  minimize: <path d="M2 9h6v2H2z" fill="currentColor" />,
  maximize: <path d="M1 1h10v10H1zM2.5 3.5v6h7v-6z" fill="currentColor" fillRule="evenodd" />,
  restore: (
    <path
      d="M4 1h7.5v7.5H9v3H1V4h3zM5.200 3v1H9v3.300h1.300V3zM2.200 6v4.300h5.600V6z"
      fill="currentColor"
      fillRule="evenodd"
    />
  ),
  close: <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />,
};

const Glyph = ({ name }: { name: keyof typeof glyphs }) => (
  <svg viewBox="0 0 12 12" width="13" height="13" aria-hidden="true">
    {glyphs[name]}
  </svg>
);

interface WindowControlsProps {
  id: AppId;
  title: string;
  maximized: boolean;
  canMaximize: boolean;
}

export const WindowControls = ({ id, title, maximized, canMaximize }: WindowControlsProps) => {
  const minimize = useWindowStore((store) => store.minimize);
  const toggleMaximize = useWindowStore((store) => store.toggleMaximize);
  const sizeAction = maximized ? "Restaurar" : "Maximizar";

  return (
    <div className="xp-title-controls" onDoubleClick={(event) => event.stopPropagation()}>
      <button type="button" title="Minimizar" aria-label={`Minimizar ${title}`} onClick={() => minimize(id)}>
        <Glyph name="minimize" />
      </button>
      {canMaximize && (
        <button type="button" title={sizeAction} aria-label={`${sizeAction} ${title}`} onClick={() => toggleMaximize(id)}>
          <Glyph name={maximized ? "restore" : "maximize"} />
        </button>
      )}
      <button type="button" title="Fechar" aria-label={`Fechar ${title}`} className="close" onClick={() => closeWindow(id)}>
        <Glyph name="close" />
      </button>
    </div>
  );
};
