"use client";
import { useState } from "react";
import { toast } from "react-toastify";
import { apiFetch } from "@/lib/api";
import { useSession } from "@/lib/auth-client";

export default function RecruiterSettingsPage() {
  const { data: session } = useSession();
  const user = session?.user;
  const [form, setForm] = useState({ name: "", image: "", headline: "", bio: "", skills: "", resumeUrl: "" });
  const input = "w-full rounded-lg border border-gray-700 bg-gray-900 px-3 py-2.5 text-sm";
  const save = async (e) => {
    e.preventDefault();
    const updates = Object.fromEntries(Object.entries(form).filter(([, v]) => v.trim()));
    try {
      await apiFetch(`/api/users/${user.id}`, { method: "PATCH", body: JSON.stringify(updates) });
      toast.success("Profile updated!");
    } catch (err) { toast.error(err.message); }
  };
  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold">Settings</h1>
      <form onSubmit={save} className="mt-6 space-y-4">
        {[["name", "Full Name", user?.name], ["image", "Photo URL", user?.image], ["headline", "Headline", "e.g. MERN Stack Developer"], ["skills", "Skills (comma separated)", "React, Node.js, MongoDB"], ["resumeUrl", "Resume URL (PDF link)", "https://..."]].map(([name, label, ph]) => (
          <div key={name}><label className="mb-1 block text-sm text-gray-300">{label}</label>
          <input value={form[name]} onChange={(e) => setForm({ ...form, [name]: e.target.value })} placeholder={ph || ""} className={input} /></div>
        ))}
        <div><label className="mb-1 block text-sm text-gray-300">Bio</label>
        <textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} rows={4} className={input} /></div>
        <button className="rounded-lg bg-[#6254ff] px-5 py-2.5 text-sm font-semibold">Save Changes</button>
      </form>
    </div>
  );
}
