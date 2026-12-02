"use client";
import { useMemo } from "react";
import Link from "next/link";
import { useAppStore, useCurrentUser } from "@/store/app-store";
import { Card, CardContent } from "@/components/ui/card";
import { BookingStatusBadge, PaymentStatusBadge } from "@/components/shared/status-badge";
import { formatCurrency, formatDate } from "@/lib/utils";
import { ClipboardList } from "lucide-react";

export default function PesananPage() {
  const user = useCurrentUser();
  const allBookings = useAppStore((s) => s.bookings);
  const bookings = useMemo(() => allBookings.filter((b) => b.customerId === user?.id), [allBookings, user?.id]);
  const services = useAppStore((s) => s.services);
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-slate-900">Pesanan Saya</h1><p className="text-sm text-slate-500 mt-1">Pantau status dan riwayat pesanan Anda.</p></div>
      {bookings.length===0 ? <div className="rounded-2xl border border-dashed bg-white p-10 text-center"><ClipboardList className="mx-auto mb-3 text-slate-400"/><p className="text-slate-600">Belum ada pesanan.</p><Link href="/booking" className="text-primary font-medium text-sm">Buat booking</Link></div> :
      <div className="space-y-3">
        {bookings.map((b)=>{ const svc = services.find(s=>s.id===b.serviceId); return (
          <Link key={b.id} href={`/pesanan/${b.id}`}><Card className="hover:shadow-md transition-shadow"><CardContent className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div><div className="font-semibold text-slate-800">{svc?.name} <span className="text-slate-400 font-normal">• {b.code}</span></div><div className="text-sm text-slate-500">{formatDate(b.date)} • {b.time} • {b.address}, Kamar {b.roomNumber}</div></div>
            <div className="flex flex-wrap items-center gap-2 sm:justify-end"><BookingStatusBadge status={b.status}/><PaymentStatusBadge status={b.paymentStatus}/><span className="font-semibold text-slate-800">{formatCurrency(b.total)}</span></div>
          </CardContent></Card></Link>
        );})}
      </div>}
    </div>
  );
}
