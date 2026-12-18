"use client";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { apiFetch } from "@/lib/api";

export default function ManageUsersPage() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("");
  const load = () => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (role) params.set("role", role);
    apiFetch(`/api/users?${params}`).then(setUsers).catch(() => {});
  };
  useEffect(load, [search, role]);
  const update = async (user, changes, message) => {
    if (!confirm(message)) return;
    await apiFetch(`/api/users/${user._id || user.id}`, { method: "PATCH", body: JSON.stringify(changes) });
    toast.success("Updated"); load();
  };
  const input = "rounded-lg border border-gray-700 bg-gray-900 px-3 py-2.5 text-sm";
  return (
    <div>
      <h1 className="text-2xl font-bold">Manage Users</h1>
      <div className="mt-5 flex flex-wrap gap-3">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by email" className={input} />
        <select value={role} onChange={(e) => setRole(e.target.value)} className={input}>
          <option value="">All Roles</option><option value="seeker">Seeker</option><option value="recruiter">Recruiter</option>
        </select>
      </div>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-gray-800 bg-gray-900">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-gray-800 text-gray-400"><tr>
            <th className="p-4">Name</th><th className="p-4">Email</th><th className="p-4">Role</th><th className="p-4">Join Date</th><th className="p-4">Status</th><th className="p-4">Actions</th>
          </tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id || u.id} className="border-b border-gray-800/60">
                <td className="p-4 font-medium">{u.name}</td><td className="p-4 text-gray-400">{u.email}</td>
                <td className="p-4 capitalize">{u.role || "seeker"}</td>
                <td className="p-4 text-gray-400">{u.createdAt ? new Date(u.createdAt).toLocaleDateString() : "-"}</td>
                <td className="p-4 capitalize">{u.status || "active"}</td>
                <td className="p-4"><div className="flex flex-wrap gap-3">
                  {u.role !== "recruiter"
                    ? <button onClick={() => update(u, { role: "recruiter" }, "Make this user a Recruiter?")} className="text-[#a59cff]">Make Recruiter</button>
                    : <button onClick={() => update(u, { role: "seeker" }, "Make this user a Seeker?")} className="text-[#a59cff]">Make Seeker</button>}
                  <button onClick={() => update(u, { status: u.status === "suspended" ? "active" : "suspended" }, "Change account status?")} className="text-red-400">
                    {u.status === "suspended" ? "Activate" : "Suspend"}
                  </button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
        {users.length === 0 && <p className="p-6 text-gray-400">No users found.</p>}
      </div>
    </div>
  );
}
