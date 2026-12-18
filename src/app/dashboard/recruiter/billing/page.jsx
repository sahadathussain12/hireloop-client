"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@/lib/api";
import { useSession } from "@/lib/auth-client";

export default function RecruiterBillingPage() {
  const { data: session } = useSession();
  const user = session?.user;
  const [payments, setPayments] = useState([]);
  const [apps, setApps] = useState([]);
  useEffect(() => {
    if (!user) return;
    apiFetch(`/api/payments?userId=${user.id}`).then(setPayments).catch(() => {});
    apiFetch(`/api/applications?seekerId=${user.id}`).then(setApps).catch(() => {});
  }, [user]);
  const limits = { free: 3, growth: 10, enterprise: 50 };
  const plan = user?.plan || "free";
  return (
    <div>
      <h1 className="text-2xl font-bold">Subscription & Billing</h1>
      <div className="mt-6 rounded-2xl border border-gray-800 bg-gray-900 p-6">
        <p className="text-sm text-gray-400">Current Plan</p>
        <p className="mt-1 text-2xl font-bold capitalize">{plan}</p>
        <p className="mt-2 text-sm text-gray-400">Active job posts allowed: {apps.length} / {limits[plan]} this month</p>
        <Link href="/pricing" className="mt-4 inline-block rounded-lg bg-[#6254ff] px-4 py-2 text-sm font-semibold">Upgrade / Downgrade</Link>
      </div>
      <h2 className="mt-8 font-semibold">Payment History</h2>
      <div className="mt-3 overflow-x-auto rounded-2xl border border-gray-800 bg-gray-900">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-gray-800 text-gray-400"><tr><th className="p-4">Date</th><th className="p-4">Plan</th><th className="p-4">Amount</th><th className="p-4">Transaction ID</th></tr></thead>
          <tbody>{payments.map((p) => (
            <tr key={p._id} className="border-b border-gray-800/60">
              <td className="p-4">{new Date(p.createdAt).toLocaleDateString()}</td>
              <td className="p-4 capitalize">{p.plan}</td><td className="p-4">${p.amount}</td>
              <td className="p-4 text-gray-400">{p.transactionId || p._id}</td>
            </tr>))}
          </tbody>
        </table>
        {payments.length === 0 && <p className="p-6 text-gray-400">No payments yet.</p>}
      </div>
    </div>
  );
}
