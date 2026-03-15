"use client";

import { useEffect, useState } from "react";
import JobDetailsModal from "@/app/components/JobDetailsModal";
import JobFilters from "@/app/components/JobFilters";
import JobBoardLoading from "@/app/components/JobBoardLoading";
import JobBoardEmpty from "@/app/components/JobBoardEmpty";
import JobBoardList from "@/app/components/JobBoardList";
import Pagination from "@/app/components/Pagination";
import { Job } from "@/app/lib/jobs";

type JobBoardFiltersProps = {
  types: string[];
  departments: string[];
  selectedType: string;
  selectedDepartment: string;
  onTypeChange: (value: string) => void;
  onDepartmentChange: (value: string) => void;
  onReset: () => void;
  activeJob: Job | null;
  onOpenDetails: (job: Job) => void;
  onCloseModal: () => void;
  filteredJobs: Job[];
  loading: boolean;
};
const ITEMS_PER_PAGE = 10;

export default function JobBoardFilters({
  types,
  departments,
  selectedType,
  selectedDepartment,
  onTypeChange,
  onDepartmentChange,
  onReset,
  activeJob,
  onOpenDetails,
  onCloseModal,
  filteredJobs,
  loading,
}: JobBoardFiltersProps) {
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedType, selectedDepartment]);

  const totalPages = Math.ceil(filteredJobs.length / ITEMS_PER_PAGE);
  const paginatedJobs = filteredJobs.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  return (
    <>
      <JobFilters
        types={types}
        departments={departments}
        selectedType={selectedType}
        selectedDepartment={selectedDepartment}
        onTypeChange={onTypeChange}
        onDepartmentChange={onDepartmentChange}
        onReset={onReset}
      />

      <section className="grid gap-4 sm:gap-6 grid-cols-1 lg:grid-cols-2 overflow-x-hidden">   
        {loading && <JobBoardLoading />}
        {!loading && filteredJobs.length === 0 && <JobBoardEmpty />}
        {!loading && filteredJobs.length > 0 && (
          <JobBoardList jobs={paginatedJobs} onOpenDetails={onOpenDetails} />
        )}
      </section>

      {!loading && filteredJobs.length > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}

      {activeJob && (
        <JobDetailsModal
          open={Boolean(activeJob)}
          job={activeJob}
          onClose={onCloseModal}
        />
      )}
    </>
  );
}