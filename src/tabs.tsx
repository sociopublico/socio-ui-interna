"use client";

export function Tabs({
  tabs,
  value,
  onChange,
  label,
}: {
  tabs: { id: string; label: string; count?: number; disabled?: boolean }[];
  value: string;
  onChange: (id: string) => void;
  label: string;
}) {
  return (
    <div className="ui-tabs" role="tablist" aria-label={label}>
      {tabs.map((tab) => {
        const selected = value === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={selected}
            disabled={tab.disabled}
            className="ui-tab"
            onClick={() => onChange(tab.id)}
          >
            {tab.label}
            {tab.count != null ? ` ${tab.count}` : ""}
          </button>
        );
      })}
    </div>
  );
}
