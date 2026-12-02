"use client";
import { useAppStore } from "@/store/app-store";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default function AdminUlasanPage() {
  const reviews = useAppStore((s) => s.reviews);
  const users = useAppStore((s) => s.users);
  const bookings = useAppStore((s) => s.bookings);
  const services = useAppStore((s) => s.services);
  const avg = reviews.length ? (reviews.reduce((a,b)=>a+b.rating,0)/reviews.length).toFixed(1) : "-";
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-slate-900">Ulasan Pelanggan</h1><p className="text-sm text-slate-500 mt-1">Pantau rating dan masukan dari pelanggan.</p></div>
      <Card><CardContent className="p-6"><div className="text-sm text-slate-500">Rata-rata rating</div><div className="text-3xl font-bold text-slate-900 flex items-center gap-2">{avg} <Star className="fill-amber-400 text-amber-400" /></div><div className="text-sm text-slate-500">{reviews.length} ulasan</div></CardContent></Card>
      <div className="space-y-3">{reviews.map(r=>{ const c=users.find(u=>u.id===r.customerId); const b=bookings.find(x=>x.id===r.bookingId); const svc=services.find(s=>s.id===b?.serviceId); return (
        <Card key={r.id}><CardContent className="p-5"><div className="flex items-center justify-between gap-3"><div className="font-medium text-slate-800">{c?.name||"Pelanggan"}</div><div className="text-xs text-slate-400">{formatDate(r.createdAt)}</div></div><div className="flex gap-1 my-2">{[1,2,3,4,5].map(i=><Star key={i} size={14} className={i<=r.rating?"fill-amber-400 text-amber-400":"text-slate-200"}/>)}</div><p className="text-sm text-slate-600">{r.comment}</p><p className="text-xs text-slate-400 mt-2">{svc?.name || "Layanan"} • {b?.code||"-"}</p></CardContent></Card>
      );})}</div>
    </div>
  );
}
