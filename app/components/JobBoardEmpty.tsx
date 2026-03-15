export default function JobBoardEmpty() {
  return (
    <div className="col-span-full rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-10 text-center text-white/70 backdrop-blur-md shadow-xl shadow-black/10">
      <p className="text-lg font-semibold text-white">No roles match your filters.</p>
      <p className="mt-2 text-sm">Try resetting the filters or selecting a different department/type.</p>
    </div>
  );
}
