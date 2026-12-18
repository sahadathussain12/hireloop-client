"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { apiFetch } from "@/lib/api";
import { useSession } from "@/lib/auth-client";

export default function SavedJobsPage() {
  const { data: session } = useSession();
  const [saved, setSaved] = useState([]);
  const load = () => { if (session?.user) apiFetch(`/api/saved-jobs?seekerId=${session.user.id}`).then(setSaved).catch(() => {}); };
  useEffect(load, [session]);
  const remove = async (id) => { await apiFetch(`/api/saved-jobs/${id}`, { method: "DELETE" }); toast.success("Removed"); load(); };
  return (
    <div>
      <h1 className="text-2xl font-bold">Saved Jobs</h1>
      <div className="mt-6 space-y-4">
        {saved.length === 0 && <p className="text-gray-400">No saved jobs yet.</p>}
        {saved.map((s) => (
          <div key={s._id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gray-800 bg-gray-900 p-5">
            <div><h2 className="font-semibold">{s.jobTitle}</h2>
            <p className="text-sm text-gray-400">{s.company} · {s.location} · BDT {s.salaryMin}–{s.salaryMax}</p>
            <p className="text-xs text-gray-500">Saved {new Date(s.createdAt).toLocaleDateString()}</p></div>
            <div className="flex gap-2">
              <Link href={`/jobs/${s.jobId}`} className="rounded-lg bg-[#6254ff] px-4 py-2 text-sm font-semibold">Apply</Link>
              <button onClick={() => remove(s._id)} className="rounded-lg border border-red-500/50 px-4 py-2 text-sm text-red-400">Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
