import { Suspense } from "react";
import DashboardShell from "./DashboardShell";

export default function DashboardLayout({ children }) {
  return (
    <Suspense fallback={<p className="p-10 text-gray-400">Loading dashboard...</p>}>
      <DashboardShell>{children}</DashboardShell>
    </Suspense>
  );
}
