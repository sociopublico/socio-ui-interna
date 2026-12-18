import type { ReactNode } from "react";

export function PageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="ui-page-header">
      <div>
        <h1 className="ui-page-header-title">{title}</h1>
        {description ? <div className="ui-page-header-description">{description}</div> : null}
      </div>
      {action ? <div>{action}</div> : null}
    </div>
  );
}
