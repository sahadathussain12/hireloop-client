"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { apiFetch, demoJobs } from "@/lib/api";
import { useSession } from "@/lib/auth-client";

export default function SeekerJobsPage() {
  const { data: session } = useSession();
  const user = session?.user;
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  useEffect(() => {
    apiFetch(`/api/jobs?status=active${search ? `&search=${encodeURIComponent(search)}` : ""}`)
      .then((d) => setJobs(Array.isArray(d) && d.length ? d : demoJobs))
      .catch(() => setJobs(demoJobs));
  }, [search]);
  const save = async (job) => {
    try {
      await apiFetch("/api/saved-jobs", { method: "POST", body: JSON.stringify({ seekerId: user.id, jobId: job._id, plan: user.plan || "free" }) });
      toast.success("Job saved!");
    } catch (e) { toast.error(e.message); }
  };
  return (
    <div>
      <h1 className="text-2xl font-bold">Browse & Apply</h1>
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search jobs..." className="mt-5 w-full rounded-lg border border-gray-700 bg-gray-900 px-3 py-2.5 text-sm" />
      <div className="mt-6 space-y-4">
        {jobs.map((job) => (
          <div key={job._id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-800 bg-gray-900 p-5">
            <div><h2 className="font-semibold">{job.title}</h2>
            <p className="text-sm text-gray-400">{job.company} · {job.location} · {job.type}</p></div>
            <div className="flex gap-2">
              <button onClick={() => save(job)} className="rounded-lg border border-gray-700 px-4 py-2 text-sm">Save</button>
              <Link href={`/jobs/${job._id}`} className="rounded-lg bg-[#6254ff] px-4 py-2 text-sm font-semibold">Apply</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
