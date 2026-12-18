"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut, useSession } from "@/lib/auth-client";

const LINKS = {
  seeker: [["Dashboard", "/dashboard/seeker"], ["Browse Jobs", "/dashboard/seeker/jobs"], ["Saved Jobs", "/dashboard/seeker/saved"], ["My Applications", "/dashboard/seeker/applications"], ["Billing", "/dashboard/seeker/billing"], ["Settings", "/dashboard/seeker/settings"]],
  recruiter: [["Dashboard", "/dashboard/recruiter"], ["My Company", "/dashboard/recruiter/company"], ["Manage Jobs", "/dashboard/recruiter/jobs"], ["Post a Job", "/dashboard/recruiter/jobs/new"], ["Billing", "/dashboard/recruiter/billing"], ["Settings", "/dashboard/recruiter/settings"]],
  admin: [["Dashboard", "/dashboard/admin"], ["Manage Users", "/dashboard/admin/users"], ["Manage Companies", "/dashboard/admin/companies"], ["Manage Jobs", "/dashboard/admin/jobs"], ["Payments", "/dashboard/admin/payments"], ["Settings", "/dashboard/admin/settings"]],
};

export default function DashboardLayout({ children }) {
  const { data: session, isPending } = useSession();
  const pathname = usePathname();
  const router = useRouter();
  const user = session?.user;
  const role = user?.role || "seeker";

  if (isPending) return <div className="min-h-screen bg-gray-950 p-10 text-gray-400">Loading...</div>;
  if (!user) return (
    <div className="flex min-h-screen items-center justify-center bg-gray-950 text-white">
      <div className="text-center"><p className="mb-4">Please sign in to view your dashboard.</p>
      <Link href="/signIn" className="rounded-lg bg-[#6254ff] px-5 py-2.5 text-sm font-semibold">Sign In</Link></div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gray-950 text-white">
      <aside className="hidden w-64 shrink-0 border-r border-gray-800 bg-gray-900 p-5 md:block">
        <Link href="/" className="text-2xl font-extrabold"><span className="text-blue-500">hire</span><span className="text-orange-500">loop</span></Link>
        <div className="mt-6 flex items-center gap-3">
          {user.image ? <img src={user.image} alt="" className="h-11 w-11 rounded-full object-cover" /> :
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#6254ff] font-semibold">{user.name?.charAt(0) || "U"}</div>}
          <div className="min-w-0"><p className="truncate text-sm font-semibold">{user.name}</p>
          <p className="truncate text-xs text-gray-400">{user.email}</p>
          <span className="mt-1 inline-block rounded-full bg-[#6254ff]/20 px-2 py-0.5 text-xs capitalize text-[#a59cff]">{role}</span></div>
        </div>
        <nav className="mt-8 space-y-1">
          {(LINKS[role] || LINKS.seeker).map(([label, href]) => (
            <Link key={href} href={href} className={`block rounded-lg px-3 py-2 text-sm ${pathname === href ? "bg-[#6254ff] text-white" : "text-gray-300 hover:bg-gray-800"}`}>{label}</Link>
          ))}
        </nav>
        <nav className="mt-8 space-y-1 border-t border-gray-800 pt-4">
          {[["Home", "/"], ["Browse Jobs", "/jobs"], ["Companies", "/companies"], ["Pricing", "/pricing"]].map(([label, href]) => (
            <Link key={href} href={href} className="block rounded-lg px-3 py-2 text-sm text-gray-400 hover:bg-gray-800">{label}</Link>
          ))}
          <button onClick={async () => { await signOut(); router.push("/"); }} className="block w-full rounded-lg px-3 py-2 text-left text-sm text-red-400 hover:bg-gray-800">Logout</button>
        </nav>
      </aside>
      <main className="min-w-0 flex-1 p-5 md:p-8">{children}</main>
    </div>
  );
}
