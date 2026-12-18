"use client";
import { Suspense } from "react";
import BillingPage from "@/component/BillingPage";

export default function Page() {
  return (
    <Suspense fallback={<p className="text-gray-400">Loading billing...</p>}>
      <BillingPage role="recruiter" />
    </Suspense>
  );
}
