"use client";
import { useState } from "react";
import Link from "next/link";
import { SEEKER_PLANS, RECRUITER_PLANS } from "@/lib/api";

const FAQS = [
  ["Can I cancel anytime?", "Yes, you can cancel or switch plans at any time with prorated billing."],
  ["Is there a refund policy?", "Paid plans come with a 14-day money-back guarantee."],
  ["What payment methods do you accept?", "We accept cards through Stripe."],
  ["Can I switch plans later?", "Yes, upgrade or downgrade whenever you need."],
];

export default function PricingPage() {
  const [tab, setTab] = useState("seeker");
  const plans = tab === "seeker" ? SEEKER_PLANS : RECRUITER_PLANS;
  return (
    <div className="min-h-screen bg-gray-950 px-5 py-10 text-white md:px-16">
      <h1 className="text-center text-3xl font-bold">Pricing</h1>
      <div className="mt-6 flex justify-center gap-2">
        {[["seeker", "For Job Seekers"], ["recruiter", "For Recruiters"]].map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)} className={`rounded-full px-5 py-2 text-sm font-medium ${tab === id ? "bg-[#6254ff]" : "bg-gray-900 text-gray-300"}`}>{label}</button>
        ))}
      </div>
      <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-3">
        {plans.map((plan, i) => (
          <div key={plan.id} className={`rounded-2xl border p-6 ${i === 1 ? "border-[#6254ff] bg-gray-900" : "border-gray-800 bg-gray-900"}`}>
            <h2 className="text-lg font-semibold">{plan.name}</h2>
            <p className="mt-3 text-4xl font-bold">${plan.price}<span className="text-sm font-normal text-gray-400">{plan.price ? "/month" : "/forever"}</span></p>
            <ul className="mt-5 space-y-2 text-sm text-gray-300">
              {plan.features.map((f) => <li key={f}>✓ {f}</li>)}
            </ul>
            <Link href="/signUp" className="mt-6 block rounded-lg bg-[#6254ff] py-3 text-center text-sm font-semibold hover:bg-[#5142ed]">Get Started</Link>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-14 max-w-3xl space-y-3">
        <h2 className="text-xl font-bold">Frequently Asked Questions</h2>
        {FAQS.map(([q, a]) => (
          <details key={q} className="rounded-xl border border-gray-800 bg-gray-900 p-4">
            <summary className="cursor-pointer font-medium">{q}</summary>
            <p className="mt-2 text-sm text-gray-400">{a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
