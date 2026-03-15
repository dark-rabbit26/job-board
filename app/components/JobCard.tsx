"use client";

import { Job } from "@/app/lib/jobs";

type JobCardProps = {
  job: Job;
  onOpenDetails: (job: Job) => void;
};

export default function JobCard({ job, onOpenDetails }: JobCardProps) {
  return (
    <article className="group relative flex flex-col gap-2.5 sm:gap-4 rounded-lg sm:rounded-2xl border border-white/10 bg-white/[0.02] p-3 sm:p-6 md:p-8 mb-4 sm:mb-8 shadow-xl shadow-black/20 backdrop-blur-xl transition-all duration-300 hover:border-white/15 hover:shadow-black/30 hover:bg-white/[0.04] sm:hover:scale-[1.02] animate-in fade-in duration-500 overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-base sm:text-lg font-semibold text-white truncate">{job.title}</h3>
          <p className="mt-1 text-xs sm:text-sm text-white/70 truncate">
            {job.department} • {job.location}
          </p>
        </div>
        <span className="rounded-full bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 px-3 py-1 text-xs font-medium text-indigo-200 whitespace-nowrap flex-shrink-0">
          {job.type}
        </span>
      </div>

      <p className="text-xs sm:text-sm leading-relaxed font-light italic text-white/60 line-clamp-2">{job.description}</p>

      <div className="mt-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
        <span className="text-xs font-medium text-white/50">{job.postedAt}</span>
        <button
          onClick={() => onOpenDetails(job)}
          className="cursor-pointer rounded-full bg-gradient-to-r from-white/15 to-white/10 px-3 sm:px-5 py-1.5 sm:py-2 text-xs font-semibold text-white transition-all duration-200 hover:from-white/25 hover:to-white/15 sm:hover:scale-105 focus:outline-none focus:ring-2 focus:ring-white/40 border border-white/10 whitespace-nowrap active:scale-95"
        >
          View details
        </button>
      </div>
    </article>
  );
}
