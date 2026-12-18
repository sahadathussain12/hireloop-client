"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth-client";

export default function DashboardPage() {
  const { data: session } = useSession();
  const router = useRouter();
  useEffect(() => {
    if (session?.user) router.replace(`/dashboard/${session.user.role || "seeker"}`);
  }, [session, router]);
  return <p className="text-gray-400">Loading your dashboard...</p>;
}
