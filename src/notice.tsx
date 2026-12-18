import type { ReactNode } from "react";

export type NoticeTone = "info" | "ok" | "aviso" | "error";

export function Notice({
  tone = "error",
  label,
  children,
}: {
  tone?: NoticeTone;
  label?: string;
  children: ReactNode;
}) {
  return (
    <p className={`ui-notice ui-notice-${tone}`} role={tone === "error" ? "alert" : "status"}>
      {label ? <span className="tipo-etiqueta ui-notice-label">{label}</span> : null}
      {children}
    </p>
  );
}
