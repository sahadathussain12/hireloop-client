"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch, demoJobs } from "@/lib/api";

export default function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams({ status: "active" });
    if (search) params.set("search", search);
    if (type) params.set("type", type);
    if (category) params.set("category", category);
    if (location) params.set("location", location);
    setLoading(true);
    apiFetch(`/api/jobs?${params}`)
      .then((data) => setJobs(Array.isArray(data) && data.length ? data : demoJobs.filter((j) =>
        (!search || (j.title + j.company).toLowerCase().includes(search.toLowerCase())) &&
        (!type || j.type === type) && (!category || j.category === category) &&
        (!location || j.location.toLowerCase().includes(location.toLowerCase())))))
      .catch(() => setJobs(demoJobs))
      .finally(() => setLoading(false));
  }, [search, type, category, location]);

  const input = "w-full rounded-lg border border-gray-700 bg-gray-900 px-3 py-2 text-sm text-white";
  return (
    <div className="min-h-screen bg-gray-950 px-5 py-10 text-white md:px-16">
      <h1 className="text-3xl font-bold">Browse Jobs</h1>
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search jobs, companies..." className={`${input} mt-6`} />
      <div className="mt-8 grid gap-8 md:grid-cols-[240px_1fr]">
        <aside className="space-y-4">
          <select value={type} onChange={(e) => setType(e.target.value)} className={input}>
            <option value="">All Types</option>{["Full-time","Part-time","Remote","Contract","Internship"].map(t=><option key={t}>{t}</option>)}
          </select>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className={input}>
            <option value="">All Categories</option>{["Engineering","Design","Marketing","Sales","Finance"].map(t=><option key={t}>{t}</option>)}
          </select>
          <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location" className={input} />
        </aside>
        <div className="space-y-4">
          {loading && <p className="text-gray-400">Loading jobs...</p>}
          {!loading && jobs.length === 0 && <p className="text-gray-400">No jobs found.</p>}
          {jobs.map((job) => (
            <Link key={job._id} href={`/jobs/${job._id}`} className="block rounded-2xl border border-gray-800 bg-gray-900 p-5 hover:border-[#6254ff]">
              <h2 className="text-lg font-semibold">{job.title}</h2>
              <p className="mt-1 text-sm text-gray-400">{job.company} · {job.location}</p>
              <div className="mt-3 flex gap-2 text-xs">
                <span className="rounded-full bg-[#6254ff]/20 px-3 py-1 text-[#a59cff]">{job.type}</span>
                <span className="rounded-full bg-gray-800 px-3 py-1">{job.category}</span>
                <span className="rounded-full bg-gray-800 px-3 py-1">{job.currency || "BDT"} {job.salaryMin}–{job.salaryMax}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
