"use client";

import { useMemo, useState } from "react";
import JobBoardHeader from "@/app/components/JobBoardHeader";
import JobBoardError from "@/app/components/JobBoardError";
import JobBoardFilters from "@/app/components/JobBoardFilters";
import { useJobs } from "@/app/hooks/useJobs";
import { Job } from "@/app/lib/jobs";

export default function JobBoard() {
  const { jobs, loading, error } = useJobs();
  const [selectedType, setSelectedType] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [activeJob, setActiveJob] = useState<Job | null>(null);

  const types = useMemo(
    () => Array.from(new Set(jobs.map((job) => job.type))).sort(),
    [jobs],
  );
  const departments = useMemo(
    () => Array.from(new Set(jobs.map((job) => job.department))).sort(),
    [jobs],
  );

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesType = selectedType ? job.type === selectedType : true;
      const matchesDept = selectedDepartment
        ? job.department === selectedDepartment
        : true;
      return matchesType && matchesDept;
    });
  }, [jobs, selectedDepartment, selectedType]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-black text-white">
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-4 sm:gap-8 md:gap-10 px-3 py-4 sm:px-6 md:px-10 md:py-10 overflow-x-hidden">
        <JobBoardHeader loading={loading} filteredJobsCount={filteredJobs.length} />

        <JobBoardError error={error} />

        <JobBoardFilters
          types={types}
          departments={departments}
          selectedType={selectedType}
          selectedDepartment={selectedDepartment}
          onTypeChange={setSelectedType}
          onDepartmentChange={setSelectedDepartment}
          onReset={() => {
            setSelectedType("");
            setSelectedDepartment("");
          }}
          activeJob={activeJob}
          onOpenDetails={setActiveJob}
          onCloseModal={() => setActiveJob(null)}
          filteredJobs={filteredJobs}
          loading={loading}
        />
      </main>
    </div>
  );
}
