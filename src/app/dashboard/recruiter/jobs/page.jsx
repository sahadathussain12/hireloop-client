"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { apiFetch } from "@/lib/api";
import { useSession } from "@/lib/auth-client";

export default function ManageJobsPage() {
  const { data: session } = useSession();
  const user = session?.user;
  const [jobs, setJobs] = useState([]);
  const load = () => { if (user) apiFetch(`/api/jobs?recruiterId=${user.id}`).then(setJobs).catch(() => {}); };
  useEffect(load, [user]);
  const limits = { free: 3, growth: 10, enterprise: 50 };
  const limit = limits[user?.plan] || 3;
  const active = jobs.filter(j => j.status === "active").length;

  const toggleStatus = async (job) => {
    await apiFetch(`/api/jobs/${job._id}`, { method: "PATCH", body: JSON.stringify({ status: job.status === "active" ? "closed" : "active" }) });
    load();
  };
  const remove = async (job) => {
    if (!confirm(`Delete "${job.title}"?`)) return;
    await apiFetch(`/api/jobs/${job._id}`, { method: "DELETE" });
    toast.success("Job deleted"); load();
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Manage Jobs</h1>
        <Link href="/dashboard/recruiter/jobs/new" className={`rounded-lg px-4 py-2 text-sm font-semibold ${active >= limit ? "pointer-events-none bg-gray-800 text-gray-500" : "bg-[#6254ff]"}`}>Post New Job</Link>
      </div>
      <p className="mt-2 text-sm text-gray-400">Active jobs: {active} / {limit} ({user?.plan || "free"} plan)</p>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-gray-800 bg-gray-900">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-gray-800 text-gray-400"><tr>
            <th className="p-4">Job Title</th><th className="p-4">Status</th><th className="p-4">Date Posted</th><th className="p-4">Actions</th>
          </tr></thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job._id} className="border-b border-gray-800/60">
                <td className="p-4 font-medium">{job.title}</td>
                <td className="p-4"><span className="rounded-full bg-[#6254ff]/20 px-3 py-1 text-xs capitalize text-[#a59cff]">{job.status}</span></td>
                <td className="p-4 text-gray-400">{job.createdAt ? new Date(job.createdAt).toLocaleDateString() : "-"}</td>
                <td className="p-4"><div className="flex flex-wrap gap-3">
                  <Link href={`/dashboard/recruiter/jobs/${job._id}/edit`} className="text-[#a59cff]">Edit</Link>
                  <Link href={`/dashboard/jobs/${job._id}/applicants`} className="text-[#a59cff]">View Applicants</Link>
                  <button onClick={() => toggleStatus(job)} className="text-gray-300">{job.status === "active" ? "Close" : "Reopen"}</button>
                  <button onClick={() => remove(job)} className="text-red-400">Delete</button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
        {jobs.length === 0 && <p className="p-6 text-gray-400">No jobs posted yet.</p>}
      </div>
    </div>
  );
}
