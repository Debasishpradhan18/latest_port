"use client";

export type FilterTab =
  | "All"
  | "Frontend"
  | "Backend"
  | "Databases"
  | "Programming";

const TABS: FilterTab[] = [
  "All",
  "Frontend",
  "Backend",
  "Databases",
  "Programming",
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
      className="soft-recessed inline-flex flex-wrap items-center gap-1.5 rounded-full p-1.5"
    >
      {TABS.map((tab) => {
        const active = selected === tab;
        return (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(tab)}
            className={`rounded-full px-4 py-2 text-xs font-semibold tracking-tight transition-colors duration-200 sm:px-5 sm:text-sm ${
              active
                ? "bg-gradient-to-b from-[#41230F] to-[#1C1009] text-[#FFFCF8] shadow-[0_10px_22px_rgba(28,16,9,0.22),inset_0_1px_1px_rgba(255,213,162,0.3)]"
                : "text-[#847568] hover:text-[#1C1009]"
            }`}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}
