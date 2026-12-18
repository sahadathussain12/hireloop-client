"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { apiFetch } from "@/lib/api";

export default function AdminJobsPage() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [category, setCategory] = useState("");
  const load = () => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (status) params.set("status", status);
    if (category) params.set("category", category);
    apiFetch(`/api/jobs?${params}`).then(setJobs).catch(() => {});
  };
  useEffect(load, [search, status, category]);
  const remove = async (job) => {
    if (!confirm(`Remove "${job.title}"?`)) return;
    await apiFetch(`/api/jobs/${job._id}`, { method: "DELETE" });
    toast.success("Job removed"); load();
  };
  const input = "rounded-lg border border-gray-700 bg-gray-900 px-3 py-2.5 text-sm";
  return (
    <div>
      <h1 className="text-2xl font-bold">Manage Jobs</h1>
      <div className="mt-5 flex flex-wrap gap-3">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search title or company" className={input} />
        <select value={status} onChange={(e) => setStatus(e.target.value)} className={input}>
          <option value="">All Status</option><option value="active">Active</option><option value="closed">Closed</option>
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className={input}>
          <option value="">All Categories</option>{["Engineering", "Design", "Marketing", "Sales", "Finance"].map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-gray-800 bg-gray-900">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-gray-800 text-gray-400"><tr>
            <th className="p-4">Title</th><th className="p-4">Company</th><th className="p-4">Category</th><th className="p-4">Type</th><th className="p-4">Date Posted</th><th className="p-4">Actions</th>
          </tr></thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job._id} className="border-b border-gray-800/60">
                <td className="p-4 font-medium">{job.title}</td><td className="p-4">{job.company}</td>
                <td className="p-4">{job.category}</td><td className="p-4">{job.type}</td>
                <td className="p-4 text-gray-400">{job.createdAt ? new Date(job.createdAt).toLocaleDateString() : "-"}</td>
                <td className="p-4"><div className="flex gap-3">
                  <Link href={`/jobs/${job._id}`} className="text-[#a59cff]">View</Link>
                  <button onClick={() => remove(job)} className="text-red-400">Remove</button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
        {jobs.length === 0 && <p className="p-6 text-gray-400">No jobs found.</p>}
      </div>
    </div>
  );
}
