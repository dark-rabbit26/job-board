"use client";

import { useEffect } from "react";
import { Job } from "@/app/lib/jobs";

type JobDetailsModalProps = {
  open: boolean;
  job: Job | null;
  onClose: () => void;
};

export default function JobDetailsModal({ open, job, onClose }: JobDetailsModalProps) {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
  if (!open) return;

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") onClose();
  };

  window.addEventListener("keydown", handleKeyDown);

  return () => {
    window.removeEventListener("keydown", handleKeyDown);
  };
}, [open, onClose]);

  if (!open || !job) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        className="cursor-pointer absolute inset-0 bg-black/50 backdrop-blur-sm transition-all duration-300 animate-in fade-in duration-200"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-h-[90vh] max-w-2xl rounded-2xl sm:rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/90 to-black/90 p-4 sm:p-6 md:p-8 shadow-2xl shadow-black/50 backdrop-blur-xl overflow-y-auto animate-in fade-in zoom-in duration-300">
        <div className="flex flex-col sm:flex-row-reverse gap-3 sm:gap-4 sm:flex-row sm:items-start sm:justify-between">
           <button
            onClick={onClose}
            className="cursor-pointer self-start sm:self-auto ml-auto inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-white/20 bg-gradient-to-r from-white/10 to-white/5 text-white/70 transition-all duration-200 hover:from-white/15 hover:to-white/10 hover:text-white hover:scale-110 hover:rotate-90 focus:outline-none focus:ring-2 focus:ring-white/40 flex-shrink-0 active:scale-95"
            aria-label="Close details"
          >
            ✕
          </button>
          <div className="flex-1 min-w-0">
            <p className="text-xs sm:text-sm font-medium uppercase tracking-widest text-white/50">
              {job.department} • {job.type}
            </p>
            <h2 className="mt-2 text-xl sm:text-2xl font-semibold text-white truncate">{job.title}</h2>
            <p className="mt-1 text-xs sm:text-sm text-white/60 truncate">{job.location}</p>
          </div>
         
        </div>

        <div className="mt-4 sm:mt-6 space-y-3 sm:space-y-4 text-xs sm:text-sm text-white/70">
          <p>{job.description}</p>
          <p>
            We’re looking for someone who thrives in a fast-paced environment and
            enjoys collaborating with teammates across disciplines.
          </p>
        </div>

        <div className="mt-6 sm:mt-8 flex flex-col gap-3 sm:gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-gradient-to-r from-white/15 to-white/10 border border-white/10 px-3 sm:px-4 py-2 text-xs font-medium text-white/80 backdrop-blur-sm">
              {job.location}
            </span>
            <span className="rounded-full bg-gradient-to-r from-white/15 to-white/10 border border-white/10 px-3 sm:px-4 py-2 text-xs font-medium text-white/80 backdrop-blur-sm">
              {job.type}
            </span>
            <span className="rounded-full bg-gradient-to-r from-white/15 to-white/10 border border-white/10 px-3 sm:px-4 py-2 text-xs font-medium text-white/80 backdrop-blur-sm">
              {job.department}
            </span>
          </div>
          <button
            onClick={() => {
              window.open(
                `https://example.com/apply/${encodeURIComponent(job.id)}`,
                "_blank",
              );
            }}
            className="cursor-pointer rounded-full bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-rose-500 px-4 sm:px-6 py-2 sm:py-3 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-rose-500/30 transition-all duration-200 hover:brightness-110 hover:shadow-rose-500/50 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-rose-500/50 min-w-[120px] text-center w-full sm:w-auto active:scale-95"
          >
            Apply now
          </button>
        </div>
      </div>
    </div>
  );
}
