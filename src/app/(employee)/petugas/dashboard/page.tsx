"use client";
import { useMemo } from "react";
import Link from "next/link";
import { useAppStore, useCurrentUser } from "@/store/app-store";
import { Card, CardContent } from "@/components/ui/card";
import { BookingStatusBadge } from "@/components/shared/status-badge";
import { formatDate } from "@/lib/utils";
import { ClipboardList, CheckCircle2, Clock, Star } from "lucide-react";

export default function PetugasDashboard() {
  const user = useCurrentUser();
  const allBookings = useAppStore((s) => s.bookings);
  const bookings = useMemo(() => allBookings.filter((b) => b.employeeId === user?.id), [allBookings, user?.id]);
  const services = useAppStore((s) => s.services);
  const allReviews = useAppStore((s) => s.reviews);
  const reviews = useMemo(() => allReviews.filter((r) => r.employeeId === user?.id), [allReviews, user?.id]);
  const today = new Date().toISOString().slice(0, 10);
  const todayJobs = bookings.filter((b) => b.date === today);
  const active = bookings.filter((b) => !["selesai","dibatalkan"].includes(b.status));
  const done = bookings.filter((b) => b.status === "selesai");
  const avg = reviews.length ? (reviews.reduce((a,b)=>a+b.rating,0)/reviews.length).toFixed(1) : "-";

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-r from-primary to-emerald-600 p-6 md:p-8 text-white">
        <p className="text-emerald-100 text-sm">Halo,</p>
        <h2 className="text-2xl md:text-3xl font-bold mt-1">{user?.name}</h2>
        <p className="text-emerald-100 mt-2">Anda memiliki {todayJobs.length} tugas hari ini.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[{l:"Tugas Hari Ini",v:todayJobs.length,i:ClipboardList},{l:"Aktif",v:active.length,i:Clock},{l:"Selesai",v:done.length,i:CheckCircle2},{l:"Rating",v:avg,i:Star}].map(s=>(
          <Card key={s.l}><CardContent className="p-5 flex items-center gap-4"><div className="h-11 w-11 rounded-xl bg-primary-50 text-primary grid place-items-center"><s.i size={20}/></div><div><div className="text-2xl font-bold text-slate-900">{s.v}</div><div className="text-xs text-slate-500">{s.l}</div></div></CardContent></Card>
        ))}
      </div>
      <Card><div className="p-5 border-b font-semibold text-slate-800">Tugas Hari Ini</div><CardContent className="p-0 divide-y">
        {todayJobs.length===0 ? <p className="p-6 text-sm text-slate-500">Tidak ada tugas hari ini.</p> : todayJobs.map(b=>{ const svc=services.find(s=>s.id===b.serviceId); return (
          <Link key={b.id} href={`/petugas/tugas/${b.id}`} className="flex items-center justify-between gap-4 p-4 hover:bg-slate-50"><div><div className="font-medium text-slate-800">{svc?.name} • {b.code}</div><div className="text-xs text-slate-500">{formatDate(b.date)} {b.time} • {b.address}, Kamar {b.roomNumber}</div></div><BookingStatusBadge status={b.status}/></Link>
        );})}
      </CardContent></Card>
    </div>
  );
}
