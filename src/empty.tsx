import type { ReactNode } from "react";

export function Empty({
  title,
  detail,
}: {
  title: ReactNode;
  detail?: ReactNode;
}) {
  return (
    <div className="ui-empty">
      <p className="ui-empty-title">{title}</p>
      {detail ? <p className="ui-empty-detail">{detail}</p> : null}
    </div>
  );
}
