type JobBoardHeaderProps = {
  loading: boolean;
  filteredJobsCount: number;
};

export default function JobBoardHeader({ loading, filteredJobsCount }: JobBoardHeaderProps) {
  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm font-medium uppercase tracking-widest bg-gradient-to-r from-indigo-400/60 to-purple-400/40 bg-clip-text text-transparent">
          Team Rudratek • Job board
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Open roles & opportunities
        </h1>
        <p className="mt-3 max-w-2xl text-base text-white/60">
          Browse current openings, filter by department or role type, and
          view position details in a clean, responsive UI.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="rounded-full border border-white/10 bg-gradient-to-r from-white/10 to-white/5 px-4 py-2 text-sm font-medium text-white/80 backdrop-blur-sm">
          {loading ? "Loading…" : `${filteredJobsCount} roles available`}
        </div>
      </div>
    </header>
  );
}