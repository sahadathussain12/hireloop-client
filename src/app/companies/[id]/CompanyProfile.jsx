"use client";
import { use, useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch, demoCompanies, demoJobs } from "@/lib/api";

export default function CompanyProfilePage({ params }) {
  const { id } = use(params);
  const [company, setCompany] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    apiFetch(`/api/companies/${id}`)
      .then((d) => { setCompany(d.company); setJobs(d.jobs || []); })
      .catch(() => {
        const demo = demoCompanies.find((c) => c._id === id);
        if (demo) {
          setCompany(demo);
          setJobs(demoJobs.filter((j) => j.company === demo.name));
        } else setNotFound(true);
      });
  }, [id]);

  if (notFound) return (
    <div className="min-h-screen bg-gray-950 px-5 py-16 text-center text-white">
      <h1 className="text-2xl font-bold">Company not found</h1>
      <Link href="/companies" className="mt-4 inline-block text-[#a59cff]">← Back to Companies</Link>
    </div>
  );
  if (!company) return <div className="min-h-screen bg-gray-950 px-5 py-16 text-center text-gray-400">Loading company...</div>;

  return (
    <div className="min-h-screen bg-gray-950 px-5 py-10 text-white md:px-16">
      <Link href="/companies" className="text-sm text-[#a59cff]">← All Companies</Link>
      <div className="mt-6 rounded-2xl border border-gray-800 bg-gray-900 p-8">
        <div className="flex flex-wrap items-center gap-5">
          {company.logo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={company.logo} alt={company.name} className="h-20 w-20 rounded-2xl object-cover" />
          ) : (
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#6254ff] text-3xl font-bold">{company.name?.charAt(0)}</div>
          )}
          <div>
            <h1 className="text-3xl font-bold">{company.name}</h1>
            <p className="mt-1 text-gray-400">{company.industry} · {company.location}</p>
            <p className="mt-1 text-sm text-[#a59cff]">{company.employeeCount} employees · {jobs.length} open jobs</p>
            {company.website && (
              <a href={company.website} target="_blank" rel="noreferrer" className="mt-1 block text-sm text-[#a59cff] hover:underline">{company.website}</a>
            )}
          </div>
        </div>
        {company.description && <p className="mt-6 leading-relaxed text-gray-300">{company.description}</p>}
      </div>

      <h2 className="mt-10 text-2xl font-bold">Open Jobs at {company.name}</h2>
      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {jobs.map((job) => (
          <Link key={job._id} href={`/jobs/${job._id}`} className="rounded-2xl border border-gray-800 bg-gray-900 p-6 transition hover:border-[#6254ff]">
            <h3 className="font-semibold">{job.title}</h3>
            <p className="mt-1 text-sm text-gray-400">{job.location} · {job.type}</p>
            <p className="mt-2 text-sm text-[#a59cff]">
              {job.currency || "BDT"} {Number(job.salaryMin || 0).toLocaleString()} – {Number(job.salaryMax || 0).toLocaleString()}
            </p>
          </Link>
        ))}
      </div>
      {jobs.length === 0 && <p className="mt-5 text-gray-400">No open jobs right now.</p>}
    </div>
  );
}
