"use client";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { apiFetch } from "@/lib/api";
import { useSession } from "@/lib/auth-client";

export default function MyCompanyPage() {
  const { data: session } = useSession();
  const user = session?.user;
  const [company, setCompany] = useState(null);
  const [form, setForm] = useState({ name: "", industry: "", website: "", location: "", employeeCount: "1-10", logo: "", description: "" });
  const input = "w-full rounded-lg border border-gray-700 bg-gray-900 px-3 py-2.5 text-sm";

  useEffect(() => {
    if (!user) return;
    apiFetch(`/api/mycompanies?recruiterId=${user.id}`).then((d) => {
      setCompany(d.company);
      if (d.company) setForm({ ...form, ...d.company });
    }).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (company) {
        await apiFetch(`/api/companies/${company._id}`, { method: "PATCH", body: JSON.stringify(form) });
        toast.success("Company updated!");
      } else {
        const data = await apiFetch("/api/companies", { method: "POST", body: JSON.stringify({ ...form, recruiterId: user.id, recruiterEmail: user.email }) });
        setCompany(data.company);
        toast.success("Company registered! Waiting for admin approval.");
      }
    } catch (err) { toast.error(err.message); }
  };

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold">My Company</h1>
      {company && <p className="mt-2 text-sm">Status: <span className="rounded-full bg-[#6254ff]/20 px-3 py-1 text-xs capitalize text-[#a59cff]">{company.status}</span></p>}
      <form onSubmit={submit} className="mt-6 space-y-4">
        {[["name", "Company Name"], ["industry", "Industry / Category"], ["website", "Website URL"], ["location", "Location"], ["logo", "Company Logo URL"]].map(([name, label]) => (
          <div key={name}><label className="mb-1 block text-sm text-gray-300">{label}</label>
          <input required={name === "name"} value={form[name] || ""} onChange={(e) => setForm({ ...form, [name]: e.target.value })} className={input} /></div>
        ))}
        <div><label className="mb-1 block text-sm text-gray-300">Employee Count</label>
          <select value={form.employeeCount} onChange={(e) => setForm({ ...form, employeeCount: e.target.value })} className={input}>
            {["1-10", "11-50", "51-200", "201-500", "500+"].map((s) => <option key={s}>{s}</option>)}
          </select></div>
        <div><label className="mb-1 block text-sm text-gray-300">Short Description</label>
          <textarea value={form.description || ""} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={4} className={input} /></div>
        <button className="rounded-lg bg-[#6254ff] px-5 py-2.5 text-sm font-semibold">{company ? "Update Company" : "Register Company"}</button>
      </form>
    </div>
  );
}
