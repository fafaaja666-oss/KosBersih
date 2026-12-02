"use client";
import { useMemo } from "react";
import Link from "next/link";
import { useAppStore, useCurrentUser } from "@/store/app-store";
import { Card, CardContent } from "@/components/ui/card";
import { BookingStatusBadge } from "@/components/shared/status-badge";
import { formatDate } from "@/lib/utils";

export default function PetugasTugasPage() {
  const user = useCurrentUser();
  const allBookings = useAppStore((s) => s.bookings);
  const bookings = useMemo(() => allBookings.filter((b) => b.employeeId === user?.id && !["selesai","dibatalkan"].includes(b.status)), [allBookings, user?.id]);
  const services = useAppStore((s) => s.services);
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-slate-900">Tugas Saya</h1><p className="text-sm text-slate-500 mt-1">Daftar pekerjaan yang ditugaskan kepada Anda.</p></div>
      <div className="space-y-3">{bookings.length===0 ? <p className="text-sm text-slate-500">Tidak ada tugas aktif.</p> : bookings.map(b=>{ const svc=services.find(s=>s.id===b.serviceId); return (
        <Link key={b.id} href={`/petugas/tugas/${b.id}`}><Card className="hover:shadow-md transition-shadow"><CardContent className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"><div><div className="font-semibold text-slate-800">{svc?.name} • {b.code}</div><div className="text-sm text-slate-500">{formatDate(b.date)} {b.time} • {b.address}, Kamar {b.roomNumber}</div></div><BookingStatusBadge status={b.status}/></CardContent></Card></Link>
      );})}</div>
    </div>
  );
}
