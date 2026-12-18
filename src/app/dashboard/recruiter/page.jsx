"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@/lib/api";
import { useSession } from "@/lib/auth-client";

export default function RecruiterHome() {
  const { data: session } = useSession();
  const user = session?.user;
  const [jobs, setJobs] = useState([]);
  const [company, setCompany] = useState(null);
  const [apps, setApps] = useState([]);
  useEffect(() => {
    if (!user) return;
    apiFetch(`/api/jobs?recruiterId=${user.id}`).then(async (data) => {
      setJobs(data);
      const all = [];
      for (const j of data) {
        const a = await apiFetch(`/api/applications?jobId=${j._id}`).catch(() => []);
        all.push(...a);
      }
      setApps(all);
    }).catch(() => {});
    apiFetch(`/api/mycompanies?recruiterId=${user.id}`).then((d) => setCompany(d.company)).catch(() => {});
  }, [user]);
  const stats = [["Total Job Posts", jobs.length], ["Total Applicants", apps.length],
    ["Active Jobs", jobs.filter(j => j.status === "active").length],
    ["Jobs Closed", jobs.filter(j => j.status === "closed").length]];
  return (
    <div>
      <h1 className="text-2xl font-bold">Welcome, {user?.name}</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-gray-800 bg-gray-900 p-5">
            <p className="text-3xl font-bold">{value}</p><p className="mt-1 text-sm text-gray-400">{label}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6">
          <h2 className="font-semibold">My Company</h2>
          {company ? <>
            <p className="mt-3">{company.name}</p>
            <p className="text-sm text-gray-400">{company.industry} · {company.location}</p>
            <span className="mt-2 inline-block rounded-full bg-[#6254ff]/20 px-3 py-1 text-xs capitalize text-[#a59cff]">{company.status}</span>
          </> : <p className="mt-3 text-sm text-gray-400">No company registered yet.</p>}
          <Link href="/dashboard/recruiter/company" className="mt-4 inline-block rounded-lg bg-[#6254ff] px-4 py-2 text-sm font-semibold">{company ? "Edit Company" : "Register Company"}</Link>
        </div>
        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6">
          <h2 className="font-semibold">Applicants per Job</h2>
          <div className="mt-4 space-y-3">
            {jobs.length === 0 && <p className="text-sm text-gray-400">No jobs posted yet.</p>}
            {jobs.map((j) => {
              const count = apps.filter(a => a.jobId === String(j._id)).length;
              return (
                <div key={j._id}>
                  <div className="flex justify-between text-sm"><span>{j.title}</span><span className="text-gray-400">{count}</span></div>
                  <div className="mt-1 h-2 rounded-full bg-gray-800"><div className="h-2 rounded-full bg-[#6254ff]" style={{ width: `${Math.min(count * 20, 100)}%` }} /></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="mt-6 rounded-2xl border border-gray-800 bg-gray-900 p-6">
        <h2 className="font-semibold">Recent Applications</h2>
        {apps.length === 0 ? <p className="mt-3 text-sm text-gray-400">No applications yet.</p> :
          apps.slice(0, 5).map((a) => <p key={a._id} className="mt-3 text-sm text-gray-300"><b>{a.seekerName || a.seekerEmail}</b> applied for {a.jobTitle} — <span className="text-[#a59cff]">{a.status}</span></p>)}
      </div>
    </div>
  );
}
