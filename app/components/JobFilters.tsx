"use client";

type JobFiltersProps = {
  types: string[];
  departments: string[];
  selectedType: string;
  selectedDepartment: string;
  onTypeChange: (value: string) => void;
  onDepartmentChange: (value: string) => void;
  onReset: () => void;
};

export default function JobFilters({
  types,
  departments,
  selectedType,
  selectedDepartment,
  onTypeChange,
  onDepartmentChange,
  onReset,
}: JobFiltersProps) {
  return (
    <section className="flex flex-col gap-2.5 sm:gap-4 rounded-xl sm:rounded-3xl border border-white/10 bg-gradient-to-r from-black/50 to-slate-900/40 p-3 sm:p-6 shadow-lg shadow-black/20 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between animate-in fade-in duration-500 overflow-x-hidden">
      <div className="flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center w-full sm:w-auto">
        <div className="flex flex-col gap-2 w-full sm:w-auto">
          <label className="text-xs font-semibold tracking-wide text-white/60">
            Filter by type
          </label>
          <select
            value={selectedType}
            onChange={(event) => onTypeChange(event.target.value)}
            className="cursor-pointer w-full sm:w-40 rounded-lg sm:rounded-xl border border-white/20 bg-gradient-to-b from-white/10 to-white/5 px-2 sm:px-4 py-1.5 sm:py-2 text-xs text-white outline-none transition-all duration-200 focus:border-white/40 focus:ring-2 focus:ring-indigo-500/40 backdrop-blur-sm"
          >
            <option value="">All</option>
            {types.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2 w-full sm:w-auto">
          <label className="text-xs font-semibold tracking-wide text-white/60">
            Filter by department
          </label>
          <select
            value={selectedDepartment}
            onChange={(event) => onDepartmentChange(event.target.value)}
            className="cursor-pointer w-full sm:w-48 rounded-lg sm:rounded-xl border border-white/20 bg-gradient-to-b from-white/10 to-white/5 px-2 sm:px-4 py-1.5 sm:py-2 text-xs text-white outline-none transition-all duration-200 focus:border-white/40 focus:ring-2 focus:ring-indigo-500/40 backdrop-blur-sm"
          >
            <option value="">All</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="cursor-pointer inline-flex items-center justify-center w-full sm:w-auto rounded-full border border-white/20 bg-gradient-to-r from-white/10 to-white/5 px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold text-white/70 transition-all duration-200 hover:from-white/20 hover:to-white/10 hover:text-white hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white/40 active:scale-95"
      >
        Reset filters
      </button>
    </section>
  );
}
