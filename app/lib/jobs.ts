export type Job = {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string; // an employment type (e.g., "Full-time", "Consultant")
  postedAt: string;
  description: string;
};

function parseDate(value: string): string {
  const parsed = Date.parse(value);
  if (Number.isNaN(parsed)) return value;
  const diffMs = Date.now() - parsed;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "1 day ago";
  return `${diffDays} days ago`;
}

export async function fetchJobs(signal?: AbortSignal): Promise<Job[]> {
  const response = await fetch("https://jsonfakery.com/jobs", {
    cache: "no-store",
    signal,
  });

  const data = (await response.json()) as Array<Record<string, unknown>>;

  return data.map((item) => {
    const id = String(item.id ?? "");
    const title = String(item.title ?? "Untitled role");
    const department = String(item.job_category ?? item.department ?? "General");
    const location = String(item.location ?? "Remote");
    const type = String(item.employment_type ?? "Unknown");
    const postedAt = parseDate(String(item.created_at ?? ""));
    const description = String(item.description ?? "");

    return { id, title, department, location, type, postedAt, description };
  });
}
