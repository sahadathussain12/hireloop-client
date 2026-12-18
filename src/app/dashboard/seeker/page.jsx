"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@/lib/api";
import { useSession } from "@/lib/auth-client";

export default function SeekerHome() {
  const { data: session } = useSession();
  const user = session?.user;
  const [saved, setSaved] = useState([]);
  const [apps, setApps] = useState([]);
  useEffect(() => {
    if (!user) return;
    apiFetch(`/api/saved-jobs?seekerId=${user.id}`).then(setSaved).catch(() => {});
    apiFetch(`/api/applications?seekerId=${user.id}`).then(setApps).catch(() => {});
  }, [user]);
  const stats = [["Saved Jobs", saved.length], ["Applications Submitted", apps.length],
    ["Interviews Scheduled", apps.filter(a => a.status === "Shortlisted").length],
    ["Offers Received", apps.filter(a => a.status === "Offered").length]];
  const statuses = ["Applied", "Under Review", "Shortlisted", "Rejected", "Offered"];
  return (
    <div>
      <h1 className="text-2xl font-bold">Welcome, {user?.name}</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-gray-800 bg-gray-900 p-5">
            <p className="text-3xl font-bold">{value}</p><p className="mt-1 text-sm text-gray-400">{label}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6">
          <h2 className="font-semibold">Your Profile</h2>
          <p className="mt-3 text-sm text-gray-300">{user?.name}</p>
          <p className="text-sm text-gray-400">{user?.email}</p>
          <p className="mt-1 text-sm capitalize text-gray-400">Plan: {user?.plan || "free"}</p>
          <Link href="/dashboard/seeker/settings" className="mt-4 inline-block rounded-lg bg-[#6254ff] px-4 py-2 text-sm font-semibold">Edit Profile</Link>
        </div>
        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6">
          <h2 className="font-semibold">Application Status</h2>
          <div className="mt-4 space-y-3">
            {statuses.map((s) => {
              const count = apps.filter(a => a.status === s).length;
              const pct = apps.length ? Math.round((count / apps.length) * 100) : 0;
              return (
                <div key={s}>
                  <div className="flex justify-between text-sm"><span>{s}</span><span className="text-gray-400">{count}</span></div>
                  <div className="mt-1 h-2 rounded-full bg-gray-800"><div className="h-2 rounded-full bg-[#6254ff]" style={{ width: `${pct}%` }} /></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="mt-6 rounded-2xl border border-gray-800 bg-gray-900 p-6">
        <h2 className="font-semibold">Recent Activity</h2>
        {apps.length === 0 ? <p className="mt-3 text-sm text-gray-400">No applications yet. <Link href="/dashboard/seeker/jobs" className="text-[#a59cff]">Browse jobs</Link></p> :
          apps.slice(0, 5).map((a) => <p key={a._id} className="mt-3 text-sm text-gray-300">Applied to <b>{a.jobTitle}</b> at {a.company} — <span className="text-[#a59cff]">{a.status}</span></p>)}
      </div>
    </div>
  );
}
