"use client";

import type { ReactNode } from "react";
import { Button } from "./button.js";

export function Pager({
  page,
  count,
  pageSize,
  onPage,
  previousLabel,
  nextLabel,
  status,
}: {
  page: number;
  count: number;
  pageSize: number;
  onPage: (page: number) => void;
  previousLabel: string;
  nextLabel: string;
  status: ReactNode;
}) {
  const pages = Math.max(1, Math.ceil(count / pageSize));
  if (count <= pageSize) return null;
  return (
    <div className="ui-pager">
      <span>{status}</span>
      <div className="ui-pager-actions">
        <Button variant="secondary" disabled={page === 0} onClick={() => onPage(page - 1)}>
          {previousLabel}
        </Button>
        <Button variant="secondary" disabled={page + 1 >= pages} onClick={() => onPage(page + 1)}>
          {nextLabel}
        </Button>
      </div>
    </div>
  );
}
