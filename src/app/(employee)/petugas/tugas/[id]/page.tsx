"use client";
import { useParams } from "next/navigation";
import { useState } from "react";
import Image from "next/image";
import { useAppStore, useCurrentUser } from "@/store/app-store";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BookingStatusBadge } from "@/components/shared/status-badge";
import { formatCurrency, formatDate, bookingStatusMap } from "@/lib/utils";
import { useToast } from "@/components/shared/providers";
import { BookingStatus } from "@/types";

const nextStatus: Record<string, BookingStatus> = {
  petugas_ditugaskan: "petugas_menuju_lokasi",
  petugas_menuju_lokasi: "sedang_dikerjakan",
  sedang_dikerjakan: "menunggu_pemeriksaan",
};

export default function PetugasTugasDetailPage() {
  const { id } = useParams<{ id: string }>();
  const user = useCurrentUser();
  const booking = useAppStore((s) => s.bookings.find((b) => b.id === id));
  const svc = useAppStore((s) => s.services.find((x) => x.id === booking?.serviceId));
  const cust = useAppStore((s) => s.users.find((u) => u.id === booking?.customerId));
  const updateBooking = useAppStore((s) => s.updateBooking);
  const pushNotif = useAppStore((s) => s.pushNotification);
  const { push } = useToast();
  const [beforeUrl, setBeforeUrl] = useState("");
  const [afterUrl, setAfterUrl] = useState("");
  if (!booking || booking.employeeId !== user?.id) return <div>Pesanan tidak ditemukan atau bukan tugas Anda.</div>;

  const setStatus = (status: BookingStatus) => {
    updateBooking(booking.id, { status });
    const statusLabel = bookingStatusMap[status]?.label || status;
    pushNotif({ userId: booking.customerId, title: "Status pesanan diperbarui", message: "Pesanan " + booking.code + ": " + statusLabel + ".", link: "/pesanan/" + booking.id });
    const admin = useAppStore.getState().users.find((u) => u.role === "admin");
    if (admin) pushNotif({ userId: admin.id, title: "Update tugas petugas", message: (user?.name || "Petugas") + " memperbarui " + booking.code + " ke " + statusLabel + ".", link: "/admin/pesanan" });
    push({ title: "Status diperbarui", variant: "success" });
  };

  const addPhoto = (type: "before" | "after") => {
    const url = type === "before" ? beforeUrl.trim() : afterUrl.trim();
    if (!url) return;
    if (type === "before") {
      updateBooking(booking.id, { beforePhotos: [...booking.beforePhotos, url] });
      setBeforeUrl("");
    } else {
      updateBooking(booking.id, { afterPhotos: [...booking.afterPhotos, url] });
      setAfterUrl("");
    }
    push({ title: "Foto ditambahkan", variant: "success" });
  };

  const toggleChecklist = (idx: number) => {
    const base = booking.checklist || [
      { id: "c1", label: "Kondisi lantai", checked: false, score: 80 },
      { id: "c2", label: "Kondisi meja", checked: false, score: 80 },
      { id: "c3", label: "Kondisi tempat tidur", checked: false, score: 80 },
      { id: "c4", label: "Kondisi permukaan perabot", checked: false, score: 80 },
      { id: "c5", label: "Kondisi kamar mandi", checked: false, score: 80 },
    ];
    const list = base.map((c, i) => (i === idx ? { ...c, checked: !c.checked, score: !c.checked ? 95 : 70 } : c));
    const kosScore = Math.round(list.reduce((a, b) => a + b.score, 0) / list.length);
    updateBooking(booking.id, { checklist: list, kosScore });
  };

  const ns = nextStatus[booking.status];

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div><h1 className="text-2xl font-bold text-slate-900">Tugas {booking.code}</h1><p className="text-sm text-slate-500">{svc?.name} • {formatDate(booking.date)} {booking.time}</p></div>
        <BookingStatusBadge status={booking.status} />
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2"><CardContent className="p-6 space-y-3 text-sm">
          <h3 className="font-semibold text-slate-800 text-base">Detail Pelanggan & Lokasi</h3>
          <div><span className="text-slate-500">Pelanggan:</span> <span className="font-medium">{cust?.name}</span></div>
          <div><span className="text-slate-500">Telepon:</span> <span className="font-medium">{cust?.phone || "-"}</span></div>
          <div><span className="text-slate-500">Alamat:</span> <span className="font-medium">{booking.address}</span></div>
          <div><span className="text-slate-500">Nomor Kamar:</span> <span className="font-medium">{booking.roomNumber}</span></div>
          <div><span className="text-slate-500">Layanan:</span> <span className="font-medium">{svc?.name}</span></div>
          <div><span className="text-slate-500">Total:</span> <span className="font-medium text-primary">{formatCurrency(booking.total)}</span></div>
          {booking.notes && <div><span className="text-slate-500">Catatan:</span> {booking.notes}</div>}
        </CardContent></Card>
        <Card><CardContent className="p-6 space-y-3">
          <h3 className="font-semibold text-slate-800">Update Status</h3>
          {ns ? <Button className="w-full" onClick={() => setStatus(ns)}>{bookingStatusMap[ns]?.label || ns}</Button> : <p className="text-sm text-slate-500">Tidak ada aksi status lanjutan.</p>}
          {booking.status === "petugas_ditugaskan" && <Button variant="outline" className="w-full" onClick={() => updateBooking(booking.id, { status: "dikonfirmasi", employeeId: undefined })}>Tolak Penugasan</Button>}
        </CardContent></Card>
      </div>

      <Card><CardContent className="p-6 space-y-4">
        <h3 className="font-semibold text-slate-800">Checklist Kebersihan & KosScore</h3>
        <div className="space-y-2">{(booking.checklist || [
          { id: "c1", label: "Kondisi lantai", checked: false, score: 80 },
          { id: "c2", label: "Kondisi meja", checked: false, score: 80 },
          { id: "c3", label: "Kondisi tempat tidur", checked: false, score: 80 },
          { id: "c4", label: "Kondisi permukaan perabot", checked: false, score: 80 },
          { id: "c5", label: "Kondisi kamar mandi", checked: false, score: 80 },
        ]).map((c, i) => (
          <label key={c.id} className="flex items-center justify-between rounded-xl border p-3"><div className="flex items-center gap-3"><input type="checkbox" checked={c.checked} onChange={() => toggleChecklist(i)} className="accent-emerald-600" /><span className="text-sm">{c.label}</span></div><span className="text-xs text-slate-500">{c.score}/100</span></label>
        ))}</div>
        {booking.kosScore != null && <div className="rounded-xl bg-primary-50 p-4 text-primary font-bold text-xl">KosScore: {booking.kosScore}/100</div>}
      </CardContent></Card>

      <Card><CardContent className="p-6 space-y-4">
        <h3 className="font-semibold text-slate-800">Dokumentasi Before/After</h3>
        <p className="text-xs text-slate-500">Masukkan URL gambar (demo). Pada produksi, gunakan Supabase Storage upload.</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium">Foto Sebelum (URL)</label>
            <div className="flex gap-2"><Input value={beforeUrl} onChange={(e) => setBeforeUrl(e.target.value)} placeholder="https://..." /><Button onClick={() => addPhoto("before")}>Tambah</Button></div>
            <div className="mt-2 space-y-2">{booking.beforePhotos.map((p, i) => <Image key={i} src={p} alt="Before" width={600} height={400} className="rounded-xl h-40 w-full object-cover" />)}</div>
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium">Foto Sesudah (URL)</label>
            <div className="flex gap-2"><Input value={afterUrl} onChange={(e) => setAfterUrl(e.target.value)} placeholder="https://..." /><Button onClick={() => addPhoto("after")}>Tambah</Button></div>
            <div className="mt-2 space-y-2">{booking.afterPhotos.map((p, i) => <Image key={i} src={p} alt="After" width={600} height={400} className="rounded-xl h-40 w-full object-cover" />)}</div>
          </div>
        </div>
      </CardContent></Card>
    </div>
  );
}
