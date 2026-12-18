import type { ReactNode } from "react";

export type ChipTone = "neutral" | "muted" | "info" | "ok" | "aviso" | "error" | "violet";

export function Chip({
  tone = "neutral",
  node = false,
  children,
}: {
  tone?: ChipTone;
  node?: boolean;
  children: ReactNode;
}) {
  return (
    <span className={`ui-chip ui-chip-${tone}`}>
      {node ? <span className="ui-chip-node" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}
