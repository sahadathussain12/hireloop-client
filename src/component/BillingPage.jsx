"use client";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "react-toastify";
import { apiFetch, SEEKER_PLANS, RECRUITER_PLANS } from "@/lib/api";
import { useSession } from "@/lib/auth-client";

// Stripe TEST MODE: test card 4242 4242 4242 4242 diye payment hobe, real taka katbe na.
// Server e live key (sk_live_) bosale tobei real payment hobe.
export default function BillingPage({ role }) {
  const { data: session } = useSession();
  const user = session?.user;
  const searchParams = useSearchParams();
  const [payments, setPayments] = useState([]);
  const [usage, setUsage] = useState(0);
  const [loadingPlan, setLoadingPlan] = useState("");
  const verifiedRef = useRef(false);
  const plans = role === "recruiter" ? RECRUITER_PLANS : SEEKER_PLANS;
  const plan = user?.plan || "free";
  const usageLabel = role === "recruiter" ? "Active job posts" : "Applications used";
  const usageLimit = role === "recruiter"
    ? { free: 3, growth: 10, enterprise: 50 }[plan]
    : { free: 3, pro: 30, premium: "Unlimited" }[plan];

  const loadPayments = () => {
    if (!user) return;
    apiFetch(`/api/payments?userId=${user.id}`).then(setPayments).catch(() => {});
    const usagePath = role === "recruiter"
      ? `/api/jobs?recruiterId=${user.id}&status=active`
      : `/api/applications?seekerId=${user.id}`;
    apiFetch(usagePath).then((d) => setUsage(Array.isArray(d) ? d.length : 0)).catch(() => {});
  };
  useEffect(loadPayments, [user, role]);

  // Stripe theke fire ashle payment verify kore plan activate
  useEffect(() => {
    const status = searchParams.get("payment");
    const sessionId = searchParams.get("session_id");
    if (status === "success" && sessionId) {
      if (verifiedRef.current) return;
      verifiedRef.current = true;
      apiFetch(`/api/stripe/verify-session/${sessionId}`)
        .then((d) => {
          if (d.paid) { toast.success(`Payment successful! ${d.plan} plan activated.`); loadPayments(); }
          else toast.error("Payment not completed yet.");
        })
        .catch((e) => toast.error(e.message))
        .finally(() => {
          // URL theke payment/session_id muche felo, refresh-e abar toast asbe na
          window.history.replaceState(null, "", window.location.pathname);
        });
    } else if (status === "cancelled") {
      if (verifiedRef.current) return;
      verifiedRef.current = true;
      toast.info("Payment cancelled.");
      window.history.replaceState(null, "", window.location.pathname);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const upgrade = async (planId) => {
    if (!user) { toast.error("Please log in first"); return; }
    setLoadingPlan(planId);
    try {
      const data = await apiFetch("/api/stripe/create-checkout-session", {
        method: "POST",
        body: JSON.stringify({ userId: user.id, email: user.email, role, plan: planId }),
      });
      window.location.assign(data.url); // Stripe hosted checkout page
    } catch (err) {
      toast.error(err.message);
      setLoadingPlan("");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold">Subscription & Billing</h1>
      <div className="mt-6 rounded-2xl border border-gray-800 bg-gray-900 p-6">
        <p className="text-sm text-gray-400">Current Plan</p>
        <p className="mt-1 text-2xl font-bold capitalize">{plan}</p>
        <p className="mt-2 text-sm text-gray-400">{usageLabel}: {usage} / {usageLimit}</p>
        <p className="mt-3 text-xs text-amber-400">Stripe test mode — test card 4242 4242 4242 4242 use koro, real taka katbe na.</p>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {plans.map((p) => (
          <div key={p.id} className={`rounded-2xl border p-6 ${p.id === plan ? "border-[#6254ff] bg-gray-900" : "border-gray-800 bg-gray-900"}`}>
            <h2 className="text-lg font-semibold">{p.name}</h2>
            <p className="mt-2 text-3xl font-bold">${p.price}<span className="text-sm font-normal text-gray-400">{p.price ? "/month" : "/forever"}</span></p>
            <ul className="mt-4 space-y-2 text-sm text-gray-300">
              {p.features.map((f) => <li key={f}>✓ {f}</li>)}
            </ul>
            {p.id === plan ? (
              <button disabled className="mt-6 w-full rounded-lg bg-gray-800 py-2.5 text-sm font-semibold text-gray-400">Current Plan</button>
            ) : p.price === 0 ? (
              <button disabled className="mt-6 w-full rounded-lg bg-gray-800 py-2.5 text-sm font-semibold text-gray-400">Free</button>
            ) : (
              <button onClick={() => upgrade(p.id)} disabled={loadingPlan === p.id}
                className="mt-6 w-full rounded-lg bg-[#6254ff] py-2.5 text-sm font-semibold hover:bg-[#5142ed] disabled:opacity-60">
                {loadingPlan === p.id ? "Redirecting to Stripe..." : `Upgrade to ${p.name}`}
              </button>
            )}
          </div>
        ))}
      </div>

      <h2 className="mt-8 font-semibold">Payment History</h2>
      <div className="mt-3 overflow-x-auto rounded-2xl border border-gray-800 bg-gray-900">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-gray-800 text-gray-400"><tr><th className="p-4">Date</th><th className="p-4">Plan</th><th className="p-4">Amount</th><th className="p-4">Transaction ID</th></tr></thead>
          <tbody>{payments.map((p) => (
            <tr key={p._id} className="border-b border-gray-800/60">
              <td className="p-4">{new Date(p.createdAt).toLocaleDateString()}</td>
              <td className="p-4 capitalize">{p.plan}{p.mode === "test" ? " (test)" : ""}</td>
              <td className="p-4">${p.amount}</td>
              <td className="max-w-[220px] truncate p-4 text-gray-400">{p.transactionId || p._id}</td>
            </tr>))}
          </tbody>
        </table>
        {payments.length === 0 && <p className="p-6 text-gray-400">No payments yet.</p>}
      </div>
    </div>
  );
}
