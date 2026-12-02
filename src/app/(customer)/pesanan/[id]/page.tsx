"use client";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useAppStore, useCurrentUser } from "@/store/app-store";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookingStatusBadge, PaymentStatusBadge } from "@/components/shared/status-badge";
import { formatCurrency, formatDate, bookingStatusMap } from "@/lib/utils";

const flow = ["menunggu_pembayaran","menunggu_konfirmasi","dikonfirmasi","petugas_ditugaskan","petugas_menuju_lokasi","sedang_dikerjakan","menunggu_pemeriksaan","selesai"];

export default function PesananDetailPage() {
  const { id } = useParams<{id:string}>();
  const user = useCurrentUser();
  const booking = useAppStore((s) => s.bookings.find((b) => b.id === id));
  const svc = useAppStore((s) => s.services.find((x) => x.id === booking?.serviceId));
  const emp = useAppStore((s) => s.users.find((u) => u.id === booking?.employeeId));
  const review = useAppStore((s) => s.reviews.find((r) => r.bookingId === id && r.customerId === user?.id));
  if (!booking || booking.customerId !== user?.id) return <div className="text-slate-500">Pesanan tidak ditemukan.</div>;
  const idx = flow.indexOf(booking.status);
  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div><h1 className="text-2xl font-bold text-slate-900">Pesanan {booking.code}</h1><p className="text-sm text-slate-500">{svc?.name} • {formatDate(booking.date)} {booking.time}</p></div>
        <div className="flex gap-2"><BookingStatusBadge status={booking.status}/><PaymentStatusBadge status={booking.paymentStatus}/></div>
      </div>

      <Card><CardContent className="p-6">
        <h3 className="font-semibold mb-4 text-slate-800">Tracking Status</h3>
        <div className="grid sm:grid-cols-4 gap-3">
          {flow.map((s,i)=>{ const done = idx>=i; const active = idx===i; return <div key={s} className={`rounded-xl border p-3 text-sm ${active?"border-primary bg-primary-50":done?"border-emerald-200 bg-emerald-50/50":"bg-slate-50 text-slate-400"}`}><div className="text-xs mb-1">{i+1}</div><div className={`font-medium ${done?"text-slate-800":"text-slate-400"}`}>{bookingStatusMap[s].label}</div></div>; })}
        </div>
      </CardContent></Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2"><CardContent className="p-6 space-y-4">
          <h3 className="font-semibold text-slate-800">Detail Pesanan</h3>
          <div className="grid sm:grid-cols-2 gap-3 text-sm">
            <div><span className="text-slate-500">Layanan:</span> <span className="font-medium">{svc?.name}</span></div>
            <div><span className="text-slate-500">Petugas:</span> <span className="font-medium">{emp?.name || "Belum ditugaskan"}</span></div>
            <div><span className="text-slate-500">Alamat:</span> <span className="font-medium">{booking.address}</span></div>
            <div><span className="text-slate-500">Kamar:</span> <span className="font-medium">{booking.roomNumber}</span></div>
            <div><span className="text-slate-500">Jadwal:</span> <span className="font-medium">{formatDate(booking.date)} {booking.time}</span></div>
            <div><span className="text-slate-500">Total:</span> <span className="font-semibold text-primary">{formatCurrency(booking.total)}</span></div>
          </div>
          {booking.notes && <div className="text-sm"><span className="text-slate-500">Catatan:</span> {booking.notes}</div>}
          {booking.kosScore != null && <div className="rounded-xl bg-primary-50 p-4"><div className="text-sm text-slate-600">KosScore</div><div className="text-3xl font-bold text-primary">{booking.kosScore}<span className="text-base font-medium text-slate-500">/100</span></div><p className="text-xs text-slate-500 mt-1">Penilaian kondisi kebersihan berdasarkan checklist petugas. Bukan pengukuran ilmiah.</p></div>}
        </CardContent></Card>
        <Card><CardContent className="p-6 space-y-3">
          <h3 className="font-semibold text-slate-800">Aksi</h3>
          {booking.paymentStatus !== "paid" && <Link href={`/pembayaran/${booking.id}`}><Button className="w-full">Bayar Sekarang</Button></Link>}
          {booking.status === "selesai" && !review && <Link href={`/ulasan?booking=${booking.id}`}><Button className="w-full" variant="outline">Beri Ulasan</Button></Link>}
          <Link href="/chat"><Button className="w-full" variant="outline">Chat Admin/Petugas</Button></Link>
        </CardContent></Card>
      </div>

      <Card><CardContent className="p-6">
        <h3 className="font-semibold text-slate-800 mb-4">Dokumentasi Before & After</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div><p className="text-sm text-slate-500 mb-2">Sebelum</p>{booking.beforePhotos.length? <div className="grid gap-2">{booking.beforePhotos.map((p,i)=><Image key={i} src={p} alt="Before" width={800} height={500} className="rounded-xl object-cover h-56 w-full"/>)}</div> : <div className="h-56 rounded-xl bg-slate-100 grid place-items-center text-sm text-slate-400">Belum ada foto</div>}</div>
          <div><p className="text-sm text-slate-500 mb-2">Sesudah</p>{booking.afterPhotos.length? <div className="grid gap-2">{booking.afterPhotos.map((p,i)=><Image key={i} src={p} alt="After" width={800} height={500} className="rounded-xl object-cover h-56 w-full"/>)}</div> : <div className="h-56 rounded-xl bg-slate-100 grid place-items-center text-sm text-slate-400">Belum ada foto</div>}</div>
        </div>
      </CardContent></Card>
    </div>
  );
}

