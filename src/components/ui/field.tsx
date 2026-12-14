import { isPlaceholder } from "@/lib/placeholder";

/** Exibe um texto de src/data e destaca os que ainda não foram preenchidos. */
export const Field = ({ children }: { children: string }) =>
  isPlaceholder(children) ? (
    <span className="placeholder" title="Informação ainda não preenchida">
      {children}
    </span>
  ) : (
    children
  );
