"use client";
import { use, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { apiFetch } from "@/lib/api";

export default function EditJobPage({ params }) {
  const { jobId } = use(params);
  const router = useRouter();
  const [form, setForm] = useState(null);
  const input = "w-full rounded-lg border border-gray-700 bg-gray-900 px-3 py-2.5 text-sm";

  useEffect(() => {
    apiFetch(`/api/jobs/${jobId}`)
      .then((d) => {
        const j = d.job;
        setForm({
          title: j.title || "", category: j.category || "Engineering", type: j.type || "Full-time",
          salaryMin: j.salaryMin ?? "", salaryMax: j.salaryMax ?? "", currency: j.currency || "BDT",
          location: j.location || "", remote: j.location === "Remote",
          deadline: j.deadline ? String(j.deadline).slice(0, 10) : "",
          description: j.description || "", responsibilities: j.responsibilities || "",
          requirements: j.requirements || "", benefits: j.benefits || "", status: j.status || "active",
        });
      })
      .catch((e) => toast.error(e.message));
  }, [jobId]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await apiFetch(`/api/jobs/${jobId}`, {
        method: "PATCH",
        body: JSON.stringify({
          ...form, salaryMin: Number(form.salaryMin), salaryMax: Number(form.salaryMax),
          location: form.remote ? "Remote" : form.location,
        }),
      });
      toast.success("Job updated!");
      router.push("/dashboard/recruiter/jobs");
    } catch (err) { toast.error(err.message); }
  };

  if (!form) return <p className="text-gray-400">Loading job...</p>;

  return (
    <div className="max-w-2xl">
      <Link href="/dashboard/recruiter/jobs" className="text-sm text-[#a59cff]">← Manage Jobs</Link>
      <h1 className="mt-2 text-2xl font-bold">Edit Job</h1>
      <form onSubmit={submit} className="mt-6 space-y-4">
        <div><label className="mb-1 block text-sm text-gray-300">Job Title</label>
          <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className={input} /></div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="mb-1 block text-sm text-gray-300">Category</label>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={input}>
              {["Engineering", "Design", "Marketing", "Sales", "Finance"].map((c) => <option key={c}>{c}</option>)}
            </select></div>
          <div><label className="mb-1 block text-sm text-gray-300">Job Type</label>
            <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className={input}>
              {["Full-time", "Part-time", "Remote", "Contract", "Internship"].map((c) => <option key={c}>{c}</option>)}
            </select></div>
          <div><label className="mb-1 block text-sm text-gray-300">Salary Min</label>
            <input type="number" value={form.salaryMin} onChange={(e) => setForm({ ...form, salaryMin: e.target.value })} className={input} /></div>
          <div><label className="mb-1 block text-sm text-gray-300">Salary Max</label>
            <input type="number" value={form.salaryMax} onChange={(e) => setForm({ ...form, salaryMax: e.target.value })} className={input} /></div>
          <div><label className="mb-1 block text-sm text-gray-300">Location</label>
            <input value={form.location} disabled={form.remote} onChange={(e) => setForm({ ...form, location: e.target.value })} className={input} /></div>
          <div><label className="mb-1 block text-sm text-gray-300">Application Deadline</label>
            <input type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} className={input} /></div>
          <div><label className="mb-1 block text-sm text-gray-300">Status</label>
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className={input}>
              {["active", "closed", "draft"].map((c) => <option key={c}>{c}</option>)}
            </select></div>
        </div>
        <label className="flex items-center gap-2 text-sm text-gray-300">
          <input type="checkbox" checked={form.remote} onChange={(e) => setForm({ ...form, remote: e.target.checked })} /> Remote job
        </label>
        {[["description", "Job Description"], ["responsibilities", "Responsibilities"], ["requirements", "Requirements"], ["benefits", "Benefits (optional)"]].map(([name, label]) => (
          <div key={name}><label className="mb-1 block text-sm text-gray-300">{label}</label>
            <textarea value={form[name]} onChange={(e) => setForm({ ...form, [name]: e.target.value })} rows={4} className={input} /></div>
        ))}
        <button className="rounded-lg bg-[#6254ff] px-5 py-2.5 text-sm font-semibold">Save Changes</button>
      </form>
    </div>
  );
}
