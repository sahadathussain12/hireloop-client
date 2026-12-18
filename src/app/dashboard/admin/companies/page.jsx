"use client";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { apiFetch } from "@/lib/api";

export default function ManageCompaniesPage() {
  const [companies, setCompanies] = useState([]);
  const load = () => apiFetch("/api/companies").then(setCompanies).catch(() => {});
  useEffect(load, []);
  const setStatus = async (company, status) => {
    await apiFetch(`/api/companies/${company._id}`, { method: "PATCH", body: JSON.stringify({ status }) });
    toast.success(`Company ${status}`); load();
  };
  return (
    <div>
      <h1 className="text-2xl font-bold">Manage Companies</h1>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-gray-800 bg-gray-900">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-gray-800 text-gray-400"><tr>
            <th className="p-4">Company</th><th className="p-4">Recruiter Email</th><th className="p-4">Industry</th><th className="p-4">Status</th><th className="p-4">Date Submitted</th><th className="p-4">Actions</th>
          </tr></thead>
          <tbody>
            {companies.map((c) => (
              <tr key={c._id} className="border-b border-gray-800/60">
                <td className="p-4 font-medium">{c.name}</td><td className="p-4 text-gray-400">{c.recruiterEmail || "-"}</td>
                <td className="p-4">{c.industry}</td>
                <td className="p-4"><span className="rounded-full bg-[#6254ff]/20 px-3 py-1 text-xs capitalize text-[#a59cff]">{c.status}</span></td>
                <td className="p-4 text-gray-400">{c.createdAt ? new Date(c.createdAt).toLocaleDateString() : "-"}</td>
                <td className="p-4"><div className="flex gap-3">
                  {c.status !== "approved" && <button onClick={() => setStatus(c, "approved")} className="text-green-400">Approve</button>}
                  {c.status !== "rejected" && <button onClick={() => setStatus(c, "rejected")} className="text-red-400">Reject</button>}
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
        {companies.length === 0 && <p className="p-6 text-gray-400">No companies yet.</p>}
      </div>
    </div>
  );
}
