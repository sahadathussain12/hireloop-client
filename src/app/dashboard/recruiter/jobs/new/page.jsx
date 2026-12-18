"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { apiFetch } from "@/lib/api";
import { useSession } from "@/lib/auth-client";

export default function PostJobPage() {
  const { data: session } = useSession();
  const user = session?.user;
  const router = useRouter();
  const [company, setCompany] = useState(null);
  const [form, setForm] = useState({ title: "", category: "Engineering", type: "Full-time", salaryMin: "", salaryMax: "", currency: "BDT", location: "", remote: false, deadline: "", description: "", responsibilities: "", requirements: "", benefits: "" });
  const input = "w-full rounded-lg border border-gray-700 bg-gray-900 px-3 py-2.5 text-sm";

  useEffect(() => {
    if (user) apiFetch(`/api/mycompanies?recruiterId=${user.id}`).then((d) => setCompany(d.company)).catch(() => {});
  }, [user]);

  const submit = async (e) => {
    e.preventDefault();
    if (!company) { toast.error("Register your company first"); return; }
    if (company.status !== "approved") { toast.error("Your company is not approved yet"); return; }
    try {
      await apiFetch("/api/jobs", { method: "POST", body: JSON.stringify({
        ...form, salaryMin: Number(form.salaryMin), salaryMax: Number(form.salaryMax),
        location: form.remote ? "Remote" : form.location,
        company: company.name, companyId: String(company._id),
        recruiterId: user.id, plan: user.plan || "free", status: "active",
      }) });
      toast.success("Job posted!");
      router.push("/dashboard/recruiter/jobs");
    } catch (err) { toast.error(err.message); }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold">Post a Job</h1>
      {company && <p className="mt-2 text-sm text-gray-400">Company: {company.name} ({company.status})</p>}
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
        </div>
        <label className="flex items-center gap-2 text-sm text-gray-300">
          <input type="checkbox" checked={form.remote} onChange={(e) => setForm({ ...form, remote: e.target.checked })} /> Remote job
        </label>
        {[["description", "Job Description"], ["responsibilities", "Responsibilities"], ["requirements", "Requirements"], ["benefits", "Benefits (optional)"]].map(([name, label]) => (
          <div key={name}><label className="mb-1 block text-sm text-gray-300">{label}</label>
            <textarea value={form[name]} onChange={(e) => setForm({ ...form, [name]: e.target.value })} rows={4} className={input} /></div>
        ))}
        <button className="rounded-lg bg-[#6254ff] px-5 py-2.5 text-sm font-semibold">Post Job</button>
      </form>
    </div>
  );
}
