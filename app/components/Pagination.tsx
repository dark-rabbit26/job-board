"use client";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-2 md:gap-3 mt-4 sm:mt-6 md:mt-8 px-2 sm:px-4 md:px-0 w-full">
      <button
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
        className="cursor-pointer px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 text-xs rounded-lg border border-white/10 bg-white/[0.02] text-white font-medium transition-all duration-200 hover:border-white/15 hover:bg-white/[0.04] hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:border-white/10 disabled:hover:bg-white/[0.02] disabled:hover:scale-100 flex-shrink-0 active:scale-95"
      >
        Prev
      </button>

      <div className="flex gap-0.5 sm:gap-1 md:gap-2 flex-wrap justify-center max-w-full">
        {totalPages <= 5 ? (
          Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={`cursor-pointer px-1.5 sm:px-2 md:px-3 py-1.5 sm:py-2 text-xs rounded-lg font-medium transition-all duration-200 flex-shrink-0 hover:scale-105 active:scale-95 ${
                currentPage === page
                  ? "bg-gradient-to-r from-indigo-500/30 to-purple-500/30 border border-indigo-500/50 text-indigo-200 scale-105"
                  : "border border-white/10 bg-white/[0.02] text-white hover:border-white/15 hover:bg-white/[0.04]"
              }`}
            >
              {page}
            </button>
          ))
        ) : (
          <>
            <button
              onClick={() => onPageChange(1)}
              className={`cursor-pointer px-1.5 sm:px-2 md:px-3 py-1.5 sm:py-2 text-xs rounded-lg font-medium transition-all duration-200 flex-shrink-0 hover:scale-105 active:scale-95 ${
                currentPage === 1
                  ? "bg-gradient-to-r from-indigo-500/30 to-purple-500/30 border border-indigo-500/50 text-indigo-200 scale-105"
                  : "border border-white/10 bg-white/[0.02] text-white hover:border-white/15 hover:bg-white/[0.04]"
              }`}
            >
              1
            </button>

            {currentPage > 3 && (
              <span className="px-0.5 py-1.5 sm:py-2 text-xs text-white/50">…</span>
            )}

            {Array.from({ length: 5 }, (_, i) => currentPage - 2 + i)
              .filter((page) => page > 1 && page < totalPages)
              .map((page) => (
                <button
                  key={page}
                  onClick={() => onPageChange(page)}
                  className={`cursor-pointer px-1.5 sm:px-2 md:px-3 py-1.5 sm:py-2 text-xs rounded-lg font-medium transition-all duration-200 flex-shrink-0 ${
                    currentPage === page
                      ? "bg-gradient-to-r from-indigo-500/30 to-purple-500/30 border border-indigo-500/50 text-indigo-200"
                      : "border border-white/10 bg-white/[0.02] text-white hover:border-white/15 hover:bg-white/[0.04]"
                  }`}
                >
                  {page}
                </button>
              ))}

            {currentPage < totalPages - 2 && (
              <span className="px-0.5 py-1.5 sm:py-2 text-xs text-white/50">…</span>
            )}

            <button
              onClick={() => onPageChange(totalPages)}
              className={`cursor-pointer px-1.5 sm:px-2 md:px-3 py-1.5 sm:py-2 text-xs rounded-lg font-medium transition-all duration-200 flex-shrink-0 hover:scale-105 active:scale-95 ${
                currentPage === totalPages
                  ? "bg-gradient-to-r from-indigo-500/30 to-purple-500/30 border border-indigo-500/50 text-indigo-200 scale-105"
                  : "border border-white/10 bg-white/[0.02] text-white hover:border-white/15 hover:bg-white/[0.04]"
              }`}
            >
              {totalPages}
            </button>
          </>
        )}
      </div>

      <button
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
        className="cursor-pointer px-2 sm:px-3 md:px-4 py-1.5 sm:py-2 text-xs rounded-lg border border-white/10 bg-white/[0.02] text-white font-medium transition-all duration-200 hover:border-white/15 hover:bg-white/[0.04] hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:border-white/10 disabled:hover:bg-white/[0.02] disabled:hover:scale-100 flex-shrink-0 active:scale-95"
      >
        Next
      </button>
    </div>
  );
}
