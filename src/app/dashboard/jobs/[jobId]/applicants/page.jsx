"use client";
import { use, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { apiFetch } from "@/lib/api";

const STATUSES = ["Applied", "Under Review", "Shortlisted", "Rejected", "Offered"];

export default function ApplicantsPage({ params }) {
  const { jobId } = use(params);
  const [apps, setApps] = useState([]);
  const load = () => apiFetch(`/api/applications?jobId=${jobId}`).then(setApps).catch(() => {});
  useEffect(load, [jobId]);
  const changeStatus = async (app, status) => {
    await apiFetch(`/api/applications/${app._id}`, { method: "PATCH", body: JSON.stringify({ status }) });
    toast.success("Status updated"); load();
  };
  return (
    <div>
      <h1 className="text-2xl font-bold">Applicants</h1>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-gray-800 bg-gray-900">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-gray-800 text-gray-400"><tr>
            <th className="p-4">Applicant</th><th className="p-4">Email</th><th className="p-4">Resume</th><th className="p-4">Status</th>
          </tr></thead>
          <tbody>
            {apps.map((a) => (
              <tr key={a._id} className="border-b border-gray-800/60">
                <td className="p-4 font-medium">{a.seekerName || "-"}</td>
                <td className="p-4 text-gray-400">{a.seekerEmail}</td>
                <td className="p-4">{a.resumeUrl ? <a href={a.resumeUrl} target="_blank" className="text-[#a59cff]">View Resume</a> : "-"}</td>
                <td className="p-4">
                  <select value={a.status} onChange={(e) => changeStatus(a, e.target.value)} className="rounded-lg border border-gray-700 bg-gray-900 px-2 py-1.5 text-sm">
                    {STATUSES.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {apps.length === 0 && <p className="p-6 text-gray-400">No applicants yet.</p>}
      </div>
    </div>
  );
}
