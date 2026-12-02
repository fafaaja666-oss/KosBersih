"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCurrentUser } from "@/store/app-store";
import { Role } from "@/types";

export function RoleGuard({ allow, children }: { allow: Role[]; children: React.ReactNode }) {
  const user = useCurrentUser();
  const router = useRouter();
  useEffect(() => {
    if (!user) router.replace("/login");
    else if (!allow.includes(user.role)) {
      const dest = user.role === "admin" ? "/admin/dashboard" : user.role === "employee" ? "/petugas/dashboard" : "/dashboard";
      router.replace(dest);
    }
  }, [user, allow, router]);
  if (!user || !allow.includes(user.role)) return <div className="min-h-screen flex items-center justify-center text-slate-500">Memuat...</div>;
  return <>{children}</>;
}
