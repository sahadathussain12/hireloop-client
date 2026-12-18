"use client";
import { use, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { apiFetch, demoJobs } from "@/lib/api";
import { useSession } from "@/lib/auth-client";

export default function JobDetailsPage({ params }) {
  const { jobId } = use(params);
  const router = useRouter();
  const { data: session } = useSession();
  const [job, setJob] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [coverLetter, setCoverLetter] = useState("");
  const [showApply, setShowApply] = useState(false);

  useEffect(() => {
    apiFetch(`/api/jobs/${jobId}`)
      .then((data) => { setJob(data.job); setSimilar(data.similar || []); })
      .catch(() => {
        const found = demoJobs.find((j) => j._id === jobId) || demoJobs[0];
        setJob(found);
        setSimilar(demoJobs.filter((j) => j._id !== found._id));
      });
  }, [jobId]);

  const handleApply = async () => {
    if (!session?.user) { router.push("/signIn"); return; }
    try {
      await apiFetch("/api/applications", { method: "POST", body: JSON.stringify({
        jobId, seekerId: session.user.id, seekerName: session.user.name,
        seekerEmail: session.user.email, coverLetter, plan: session.user.plan || "free",
      }) });
      toast.success("Application submitted!");
      setShowApply(false);
    } catch (e) { toast.error(e.message); }
  };

  if (!job) return <div className="min-h-screen bg-gray-950 px-5 py-10 text-gray-400">Loading...</div>;
  return (
    <div className="min-h-screen bg-gray-950 px-5 py-10 text-white md:px-16">
      <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
        <div>
          <h1 className="text-3xl font-bold">{job.title}</h1>
          <p className="mt-2 text-gray-400">{job.company} · {job.location} · {job.type}</p>
          <p className="mt-1 text-[#a59cff]">{job.currency || "BDT"} {job.salaryMin}–{job.salaryMax}</p>
          <h2 className="mt-8 text-xl font-semibold">Job Description</h2>
          <p className="mt-2 text-gray-300">{job.description}</p>
          <h2 className="mt-6 text-xl font-semibold">Responsibilities</h2>
          <p className="mt-2 text-gray-300">{job.responsibilities}</p>
          <h2 className="mt-6 text-xl font-semibold">Requirements</h2>
          <p className="mt-2 text-gray-300">{job.requirements}</p>
          {job.benefits && <><h2 className="mt-6 text-xl font-semibold">Benefits</h2><p className="mt-2 text-gray-300">{job.benefits}</p></>}
        </div>
        <aside className="h-fit rounded-2xl border border-gray-800 bg-gray-900 p-6">
          <h3 className="font-semibold">{job.company}</h3>
          <p className="mt-1 text-sm text-gray-400">{job.location}</p>
          <button onClick={() => session?.user ? setShowApply(true) : router.push("/signIn")} className="mt-5 w-full rounded-lg bg-[#6254ff] py-3 text-sm font-semibold hover:bg-[#5142ed]">Apply Now</button>
        </aside>
      </div>
      {showApply && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 px-4">
          <div className="w-full max-w-md rounded-2xl bg-gray-900 p-6">
            <h3 className="text-lg font-semibold">Apply for {job.title}</h3>
            <textarea value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)} placeholder="Cover letter (optional)" rows={5} className="mt-4 w-full rounded-lg border border-gray-700 bg-gray-800 p-3 text-sm" />
            <div className="mt-4 flex gap-3">
              <button onClick={handleApply} className="flex-1 rounded-lg bg-[#6254ff] py-2.5 text-sm font-semibold">Submit Application</button>
              <button onClick={() => setShowApply(false)} className="flex-1 rounded-lg border border-gray-700 py-2.5 text-sm">Cancel</button>
            </div>
          </div>
        </div>
      )}
      {similar.length > 0 && (
        <div className="mt-12">
          <h2 className="text-xl font-semibold">Similar Jobs</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {similar.map((j) => (
              <Link key={j._id} href={`/jobs/${j._id}`} className="rounded-2xl border border-gray-800 bg-gray-900 p-5 hover:border-[#6254ff]">
                <h3 className="font-semibold">{j.title}</h3>
                <p className="mt-1 text-sm text-gray-400">{j.company} · {j.location}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
