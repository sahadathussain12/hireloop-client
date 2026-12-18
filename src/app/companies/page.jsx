"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch, demoCompanies } from "@/lib/api";

const INDUSTRIES = ["All", "Fintech", "AI", "Developer Tools", "E-Commerce", "Healthcare", "Education"];

export default function CompaniesPage() {
  const [companies, setCompanies] = useState([]);
  const [industry, setIndustry] = useState("All");
  useEffect(() => {
    const params = new URLSearchParams({ status: "approved" });
    if (industry !== "All") params.set("industry", industry);
    apiFetch(`/api/companies?${params}`)
      .then((data) => setCompanies(Array.isArray(data) && data.length ? data : demoCompanies.filter(c => industry === "All" || c.industry === industry)))
      .catch(() => setCompanies(demoCompanies.filter(c => industry === "All" || c.industry === industry)));
  }, [industry]);
  return (
    <div className="min-h-screen bg-gray-950 px-5 py-10 text-white md:px-16">
      <h1 className="text-3xl font-bold">Companies</h1>
      <div className="mt-6 flex flex-wrap gap-2">
        {INDUSTRIES.map((i) => (
          <button key={i} onClick={() => setIndustry(i)} className={`rounded-full px-4 py-2 text-sm ${industry === i ? "bg-[#6254ff] text-white" : "bg-gray-900 text-gray-300"}`}>{i}</button>
        ))}
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {companies.map((c) => (
          <Link key={c._id} href={`/companies/${c._id}`} className="rounded-2xl border border-gray-800 bg-gray-900 p-6 transition hover:border-[#6254ff]">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#6254ff] text-xl font-bold">{c.name?.charAt(0)}</div>
            <h2 className="mt-4 text-lg font-semibold">{c.name}</h2>
            <p className="text-sm text-gray-400">{c.industry} · {c.location}</p>
            <p className="mt-2 text-sm text-gray-400">{c.description}</p>
            <p className="mt-4 text-sm text-[#a59cff]">{c.employeeCount} employees · {c.openJobs ?? 0} open jobs</p>
          </Link>
        ))}
      </div>
      {companies.length === 0 && <p className="mt-8 text-gray-400">No companies found.</p>}
    </div>
  );
}
