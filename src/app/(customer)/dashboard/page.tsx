"use client";
import { useMemo } from "react";
import Link from "next/link";
import { CalendarPlus, ClipboardList, Clock, Crown, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAppStore, useCurrentUser } from "@/store/app-store";
import { formatCurrency, formatDate } from "@/lib/utils";
import { BookingStatusBadge } from "@/components/shared/status-badge";

export default function CustomerDashboard() {
  const user = useCurrentUser();
  const allBookings = useAppStore((s) => s.bookings);
  const bookings = useMemo(() => allBookings.filter((b) => b.customerId === user?.id), [allBookings, user?.id]);
  const services = useAppStore((s) => s.services);
  const subs = useAppStore((s) => s.subscriptions.find((x) => x.customerId === user?.id && x.status === "active"));
  const plan = useAppStore((s) => s.plans.find((p) => p.id === subs?.planId));
  const active = bookings.filter((b) => !["selesai","dibatalkan"].includes(b.status));
  const recent = bookings.slice(0, 4);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-r from-primary to-emerald-600 p-6 md:p-8 text-white">
        <p className="text-emerald-100 text-sm">Selamat datang kembali,</p>
        <h2 className="text-2xl md:text-3xl font-bold mt-1">{user?.name}</h2>
        <p className="text-emerald-100 mt-2 max-w-xl">Kelola pesanan kebersihan kamar kosmu dengan mudah. Kamar bersih, pikiran lebih tenang.</p>
        <Link href="/booking" className="inline-block mt-5"><Button className="bg-white text-primary hover:bg-emerald-50"><CalendarPlus size={16}/> Booking Sekarang</Button></Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {label:"Total Pesanan", value:bookings.length, icon:ClipboardList},
          {label:"Sedang Berlangsung", value:active.length, icon:Clock},
          {label:"Selesai", value:bookings.filter(b=>b.status==="selesai").length, icon:Star},
          {label:"Langganan", value:plan?plan.name:"Belum ada", icon:Crown},
        ].map((s)=> (
          <Card key={s.label}><CardContent className="p-5 flex items-center gap-4"><div className="h-11 w-11 rounded-xl bg-primary-50 text-primary grid place-items-center"><s.icon size={20}/></div><div><div className="text-2xl font-bold text-slate-900">{s.value}</div><div className="text-xs text-slate-500">{s.label}</div></div></CardContent></Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="p-5 border-b flex items-center justify-between"><h3 className="font-semibold text-slate-800">Pesanan Terbaru</h3><Link href="/pesanan" className="text-sm text-primary">Lihat semua</Link></div>
          <CardContent className="p-0">
            {recent.length===0 ? <div className="p-8 text-center text-slate-500 text-sm">Belum ada pesanan. <Link href="/booking" className="text-primary">Buat booking pertama</Link>.</div> :
            <div className="divide-y">{recent.map((b)=>{ const svc = services.find(s=>s.id===b.serviceId); return (
              <Link key={b.id} href={`/pesanan/${b.id}`} className="flex items-center justify-between gap-4 p-4 hover:bg-slate-50">
                <div><div className="font-medium text-slate-800">{svc?.name} <span className="text-slate-400 font-normal">• {b.code}</span></div><div className="text-xs text-slate-500">{formatDate(b.date)} • {b.time}</div></div>
                <div className="text-right"><div className="text-sm font-medium text-slate-800">{formatCurrency(b.total)}</div><div className="mt-1"><BookingStatusBadge status={b.status} /></div></div>
              </Link>
            );})}</div>}
          </CardContent>
        </Card>
        <Card>
          <div className="p-5 border-b"><h3 className="font-semibold text-slate-800">Langganan Aktif</h3></div>
          <CardContent className="p-5">
            {subs && plan ? (
              <div>
                <div className="text-lg font-bold text-slate-900">{plan.name}</div>
                <p className="text-sm text-slate-500 mb-4">{plan.visitsPerMonth}x pembersihan / bulan</p>
                <div className="rounded-xl bg-primary-50 p-4 text-sm"><div className="flex justify-between mb-1"><span className="text-slate-600">Sisa kunjungan</span><span className="font-semibold text-primary">{subs.remainingVisits}x</span></div><div className="flex justify-between"><span className="text-slate-600">Berakhir</span><span className="font-medium">{formatDate(subs.endDate)}</span></div></div>
              </div>
            ) : (
              <div className="text-sm text-slate-500">Belum ada langganan aktif. <Link href="/langganan" className="text-primary font-medium">Lihat paket</Link> untuk harga lebih hemat.</div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
