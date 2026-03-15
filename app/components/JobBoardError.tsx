type JobBoardErrorProps = {
  error: string | null;
};

export default function JobBoardError({ error }: JobBoardErrorProps) {
  if (!error) return null;

  return (
    <div className="col-span-full rounded-3xl border border-red-500/20 bg-gradient-to-br from-red-500/10 to-red-600/5 p-10 text-center text-white/80 backdrop-blur-md shadow-xl shadow-red-500/10">
      <p className="text-lg font-semibold text-white">Unable to load jobs</p>
      <p className="mt-2 text-sm text-white/70">{error}</p>
    </div>
  );
}