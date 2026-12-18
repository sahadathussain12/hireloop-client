"use client";
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

export default function AdminHome() {
  const [stats, setStats] = useState(null);
  const [payments, setPayments] = useState([]);
  useEffect(() => {
    apiFetch("/api/stats").then(setStats).catch(() => {});
    apiFetch("/api/payments").then(setPayments).catch(() => {});
  }, []);
  const cards = stats ? [["Total Users", stats.totalUsers], ["Total Recruiters", stats.recruiters],
    ["Total Companies", stats.companies], ["Total Jobs Posted", stats.totalJobs],
    ["Platform Revenue", `$${stats.revenue}`]] : [];
  return (
    <div>
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-gray-800 bg-gray-900 p-5">
            <p className="text-3xl font-bold">{value}</p><p className="mt-1 text-sm text-gray-400">{label}</p>
          </div>
        ))}
        {!stats && <p className="text-gray-400">Loading stats...</p>}
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6">
          <h2 className="font-semibold">Jobs by Category</h2>
          <div className="mt-4 space-y-3">
            {(stats?.jobsByCategory || []).map((c) => (
              <div key={c._id || "other"}>
                <div className="flex justify-between text-sm"><span>{c._id || "Other"}</span><span className="text-gray-400">{c.count}</span></div>
                <div className="mt-1 h-2 rounded-full bg-gray-800"><div className="h-2 rounded-full bg-[#6254ff]" style={{ width: `${Math.min(c.count * 20, 100)}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6">
          <h2 className="font-semibold">Recent Payments</h2>
          {payments.length === 0 ? <p className="mt-3 text-sm text-gray-400">No payments yet.</p> :
            payments.slice(0, 5).map((p) => <p key={p._id} className="mt-3 text-sm text-gray-300">{p.email} — <b className="capitalize">{p.plan}</b> (${p.amount})</p>)}
        </div>
      </div>
    </div>
  );
}
