import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { closeWindow } from "@/lib/actions";
import { openExternalWindow } from "@/lib/external-window";
import { bannerLines, PROMPT, runCommand, type TerminalAction } from "@/lib/terminal";

export const Terminal = () => {
  const [lines, setLines] = useState(bannerLines);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  /** Distância do fim do histórico; 0 é a linha em edição. */
  const [historyOffset, setHistoryOffset] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    // Com chaves: scrollIntoView pode devolver uma Promise, que o React trataria como limpeza.
    void endRef.current?.scrollIntoView({ block: "nearest" });
  }, [lines]);

  const perform = (action: TerminalAction) => {
    if (action.type === "clear") setLines([]);
    if (action.type === "exit") closeWindow("terminal");
    if (action.type === "open") openExternalWindow(action.url);
  };

  const submit = () => {
    const { output, action } = runCommand(input);
    setLines([...lines, `${PROMPT}${input}`, ...output, ""]);
    if (input.trim()) setHistory([...history, input]);
    setInput("");
    setHistoryOffset(0);
    if (action) perform(action);
  };

  const recall = (offset: number) => {
    const next = Math.max(0, Math.min(history.length, offset));
    setHistoryOffset(next);
    setInput(history[history.length - next] ?? "");
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") return submit();
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
    recall(historyOffset + (event.key === "ArrowUp" ? 1 : -1));
  };

  const handleClick = () => {
    // Não rouba o foco de quem está selecionando texto para copiar.
    if (!window.getSelection()?.toString()) inputRef.current?.focus();
  };

  return (
    <div className="terminal" onClick={handleClick}>
      <div role="log" aria-label="Saída do terminal">
        {lines.map((line, index) => (
          <div key={index} className="terminal-line">
            {line}
          </div>
        ))}
      </div>
      <div ref={endRef} className="flex">
        <span aria-hidden="true">{PROMPT}</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          aria-label="Digite um comando"
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={handleKeyDown}
        />
      </div>
    </div>
  );
};
