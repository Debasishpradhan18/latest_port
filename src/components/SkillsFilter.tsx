"use client";

export type FilterTab =
  | "All"
  | "Programming"
  | "Frontend"
  | "Backend"
  | "Databases"
  | "Computer Science";

const TABS: Array<{ id: FilterTab; label: string }> = [
  { id: "All", label: "All" },
  { id: "Programming", label: "Programming" },
  { id: "Frontend", label: "Frontend" },
  { id: "Backend", label: "Backend" },
  { id: "Databases", label: "Databases" },
  { id: "Computer Science", label: "CS" },
];

interface SkillsFilterProps {
  selected: FilterTab;
  onSelect: (tab: FilterTab) => void;
}

export function SkillsFilter({ selected, onSelect }: SkillsFilterProps) {
  return (
    <div
      role="tablist"
      aria-label="Filter skills by category"
      className="soft-recessed inline-flex flex-wrap items-center gap-1 rounded-full p-1.5"
    >
      {TABS.map((tab) => {
        const active = selected === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(tab.id)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-tight transition-colors duration-200 sm:px-4 sm:text-sm ${
              active
                ? "bg-gradient-to-b from-[#41230F] to-[#1C1009] text-[#FFFCF8] shadow-[0_10px_22px_rgba(28,16,9,0.22),inset_0_1px_1px_rgba(255,213,162,0.3)]"
                : "text-[#67594D] hover:text-[#1C1009]"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
