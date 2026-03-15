"use client";

import JobCard from "@/app/components/JobCard";
import { Job } from "@/app/lib/jobs";

type JobBoardListProps = {
  jobs: Job[];
  onOpenDetails: (job: Job) => void;
};

export default function JobBoardList({ jobs, onOpenDetails }: JobBoardListProps) {
  return (
    <>
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} onOpenDetails={onOpenDetails} />
      ))}
    </>
  );
}
