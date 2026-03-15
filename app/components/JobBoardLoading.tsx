export default function JobBoardLoading() {
  return (
    <div className="col-span-full rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-10 text-center text-white/70 backdrop-blur-md shadow-xl shadow-black/10">
      <p className="text-lg font-semibold text-white">Loading jobs…</p>
      <p className="mt-2 text-sm">This may take a second; please wait.</p>
    </div>
  );
}
