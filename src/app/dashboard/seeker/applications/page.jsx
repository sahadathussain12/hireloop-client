"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@/lib/api";
import { useSession } from "@/lib/auth-client";

function relative(date) {
  const days = Math.floor((Date.now() - new Date(date)) / 86400000);
  if (days === 0) return "today";
  if (days === 1) return "1 day ago";
  return `${days} days ago`;
}

export default function MyApplicationsPage() {
  const { data: session } = useSession();
  const [apps, setApps] = useState([]);
  useEffect(() => {
    if (session?.user) apiFetch(`/api/applications?seekerId=${session.user.id}`).then(setApps).catch(() => {});
  }, [session]);
  return (
    <div>
      <h1 className="text-2xl font-bold">My Applications</h1>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-gray-800 bg-gray-900">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-gray-800 text-gray-400"><tr>
            <th className="p-4">Job Title</th><th className="p-4">Company</th><th className="p-4">Date Applied</th><th className="p-4">Status</th><th className="p-4"></th>
          </tr></thead>
          <tbody>
            {apps.map((a) => (
              <tr key={a._id} className="border-b border-gray-800/60">
                <td className="p-4 font-medium">{a.jobTitle}</td><td className="p-4">{a.company}</td>
                <td className="p-4 text-gray-400">{relative(a.createdAt)}</td>
                <td className="p-4"><span className="rounded-full bg-[#6254ff]/20 px-3 py-1 text-xs text-[#a59cff]">{a.status}</span></td>
                <td className="p-4"><Link href={`/jobs/${a.jobId}`} className="text-[#a59cff]">View Details</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
        {apps.length === 0 && <p className="p-6 text-gray-400">No applications yet.</p>}
      </div>
    </div>
  );
}
