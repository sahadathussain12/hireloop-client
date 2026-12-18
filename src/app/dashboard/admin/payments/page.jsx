"use client";
import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";

export default function AdminPaymentsPage() {
  const [payments, setPayments] = useState([]);
  useEffect(() => { apiFetch("/api/payments").then(setPayments).catch(() => {}); }, []);
  const now = new Date();
  const monthly = payments.filter((p) => {
    const d = new Date(p.createdAt);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });
  const cards = [
    ["Total Revenue", `$${payments.reduce((s, p) => s + (Number(p.amount) || 0), 0)}`],
    ["Monthly Revenue", `$${monthly.reduce((s, p) => s + (Number(p.amount) || 0), 0)}`],
    ["Active Seeker Subscriptions", payments.filter(p => ["pro", "premium"].includes(p.plan)).length],
    ["Active Recruiter Subscriptions", payments.filter(p => ["growth", "enterprise"].includes(p.plan)).length],
  ];
  return (
    <div>
      <h1 className="text-2xl font-bold">Payments & Subscriptions</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-gray-800 bg-gray-900 p-5">
            <p className="text-3xl font-bold">{value}</p><p className="mt-1 text-sm text-gray-400">{label}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-gray-800 bg-gray-900">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-gray-800 text-gray-400"><tr>
            <th className="p-4">User Email</th><th className="p-4">Plan</th><th className="p-4">Amount</th><th className="p-4">Date</th><th className="p-4">Transaction ID</th><th className="p-4">Status</th>
          </tr></thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p._id} className="border-b border-gray-800/60">
                <td className="p-4">{p.email}</td><td className="p-4 capitalize">{p.plan}</td>
                <td className="p-4">${p.amount}</td>
                <td className="p-4 text-gray-400">{new Date(p.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</td>
                <td className="p-4 text-gray-400">{p.transactionId || p._id}</td>
                <td className="p-4 capitalize">{p.status || "completed"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {payments.length === 0 && <p className="p-6 text-gray-400">No payments yet.</p>}
      </div>
    </div>
  );
}
