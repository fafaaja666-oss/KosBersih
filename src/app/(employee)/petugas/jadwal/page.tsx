"use client";
import { useMemo } from "react";
import { useAppStore, useCurrentUser } from "@/store/app-store";
import { Card, CardContent } from "@/components/ui/card";
import { formatDate } from "@/lib/utils";
import { BookingStatusBadge } from "@/components/shared/status-badge";

export default function PetugasJadwalPage() {
  const user = useCurrentUser();
  const allBookings = useAppStore((s) => s.bookings);
  const bookings = useMemo(() => allBookings.filter((b) => b.employeeId === user?.id).sort((a,b)=> (a.date+a.time).localeCompare(b.date+b.time)), [allBookings, user?.id]);
  const services = useAppStore((s) => s.services);
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-slate-900">Jadwal Kerja</h1><p className="text-sm text-slate-500 mt-1">Jadwal tugas yang ditugaskan kepada Anda.</p></div>
      <div className="space-y-3">{bookings.map(b=>{ const svc=services.find(s=>s.id===b.serviceId); return (
        <Card key={b.id}><CardContent className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"><div><div className="font-semibold text-slate-800">{formatDate(b.date)} • {b.time}</div><div className="text-sm text-slate-500">{svc?.name} • {b.address}, Kamar {b.roomNumber}</div></div><BookingStatusBadge status={b.status}/></CardContent></Card>
      );})}{bookings.length===0 && <p className="text-sm text-slate-500">Belum ada jadwal.</p>}</div>
    </div>
  );
}
