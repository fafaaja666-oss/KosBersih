"use client";
import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/input";
import { useAppStore, useCurrentUser } from "@/store/app-store";
import { formatCurrency } from "@/lib/utils";
import { useToast } from "@/components/shared/providers";

export default function BookingPage() {
  const user = useCurrentUser();
  const allServices = useAppStore((s) => s.services);
  const services = useMemo(() => allServices.filter((x) => x.active && x.category !== "additional"), [allServices]);
  const addOns = useAppStore((s) => s.addOns);
  const createBooking = useAppStore((s) => s.createBooking);
  const pushNotif = useAppStore((s) => s.pushNotification);
  const router = useRouter();
  const sp = useSearchParams();
  const { push } = useToast();
  const [form, setForm] = useState({ serviceId: sp.get("service") || "svc-basic", date: "", time: "09:00", address: "", roomNumber: "", notes: "", addOnIds: [] as string[] });
  const address = form.address || user?.address || "";
  const roomNumber = form.roomNumber || user?.roomNumber || "";

  const svc = services.find((s) => s.id === form.serviceId) || services[0];
  const addOnTotal = form.addOnIds.reduce((sum, id) => sum + (addOns.find((a) => a.id === id)?.price || 0), 0);
  const total = (svc?.price || 0) + addOnTotal;
  const set = (k: string, v: string | string[]) => setForm((f) => ({ ...f, [k]: v }));
  const toggleAddOn = (id: string) => setForm((f) => ({ ...f, addOnIds: f.addOnIds.includes(id) ? f.addOnIds.filter((x) => x !== id) : [...f.addOnIds, id] }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!form.date || !form.time || !address || !roomNumber) return push({ title: "Lengkapi form", description: "Tanggal, jam, alamat, dan nomor kamar wajib diisi.", variant: "error" });
    const booking = createBooking({ customerId: user.id, serviceId: svc.id, addOnIds: form.addOnIds, date: form.date, time: form.time, address, roomNumber, notes: form.notes, subtotal: svc.price, addOnTotal, total });
    pushNotif({ userId: user.id, title: "Pesanan berhasil dibuat", message: `Pesanan ${booking.code} menunggu pembayaran.`, link: `/pembayaran/${booking.id}` });
    const admin = useAppStore.getState().users.find((u) => u.role === "admin");
    if (admin) pushNotif({ userId: admin.id, title: "Pesanan baru", message: `${user.name} membuat pesanan ${booking.code}.`, link: "/admin/pesanan" });
    push({ title: "Booking dibuat", description: "Lanjutkan ke pembayaran.", variant: "success" });
    router.push(`/pembayaran/${booking.id}`);
  };

  return (
    <div className="max-w-5xl space-y-6">
      <div><h1 className="text-2xl font-bold text-slate-900">Booking Layanan</h1><p className="text-sm text-slate-500 mt-1">Isi detail pesanan dan jadwal pembersihan kamar kos Anda.</p></div>
      <form onSubmit={submit} className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card><CardContent className="p-6 space-y-4">
            <h3 className="font-semibold text-slate-800">Pilih Layanan</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {services.map((s) => (
                <button type="button" key={s.id} onClick={() => set("serviceId", s.id)} className={`text-left rounded-xl border p-4 transition ${form.serviceId===s.id?"border-primary bg-primary-50":"hover:border-slate-300"}`}>
                  <div className="font-semibold text-slate-800">{s.name}</div>
                  <div className="text-sm text-primary font-medium">{formatCurrency(s.price)}</div>
                  <div className="text-xs text-slate-500 mt-1">{s.durationMinutes} menit</div>
                </button>
              ))}
            </div>
          </CardContent></Card>
          <Card><CardContent className="p-6 space-y-4">
            <h3 className="font-semibold text-slate-800">Jadwal & Lokasi</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div><Label>Tanggal</Label><Input type="date" required value={form.date} onChange={e=>set("date",e.target.value)} /></div>
              <div><Label>Jam</Label><Select required value={form.time} onChange={e=>set("time",e.target.value)}>{["08:00","09:00","10:00","11:00","13:00","14:00","15:00","16:00"].map(t=><option key={t} value={t}>{t}</option>)}</Select></div>
            </div>
            <div><Label>Alamat Kos</Label><Input required value={address} onChange={e=>set("address",e.target.value)} placeholder="Nama kos, jalan, kota" /></div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div><Label>Nomor Kamar</Label><Input required value={roomNumber} onChange={e=>set("roomNumber",e.target.value)} placeholder="Contoh: A-12" /></div>
              <div><Label>Catatan (opsional)</Label><Input value={form.notes} onChange={e=>set("notes",e.target.value)} placeholder="Permintaan khusus" /></div>
            </div>
          </CardContent></Card>
          <Card><CardContent className="p-6 space-y-4">
            <h3 className="font-semibold text-slate-800">Tambahan Layanan</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {addOns.map((a) => (
                <label key={a.id} className={`flex items-center justify-between rounded-xl border p-3 cursor-pointer ${form.addOnIds.includes(a.id)?"border-primary bg-primary-50":""}`}>
                  <div className="flex items-center gap-3"><input type="checkbox" checked={form.addOnIds.includes(a.id)} onChange={()=>toggleAddOn(a.id)} className="accent-emerald-600" /><span className="text-sm text-slate-700">{a.name}</span></div>
                  <span className="text-sm font-medium text-slate-800">{formatCurrency(a.price)}</span>
                </label>
              ))}
            </div>
          </CardContent></Card>
        </div>
        <div>
          <Card className="sticky top-24"><CardContent className="p-6 space-y-4">
            <h3 className="font-semibold text-slate-800">Ringkasan Pesanan</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-slate-500">Layanan</span><span className="font-medium">{svc?.name}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Harga layanan</span><span>{formatCurrency(svc?.price||0)}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Tambahan</span><span>{formatCurrency(addOnTotal)}</span></div>
              <div className="border-t pt-2 flex justify-between font-semibold text-slate-900"><span>Total</span><span className="text-primary">{formatCurrency(total)}</span></div>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-500">Dengan melanjutkan, Anda akan diarahkan ke halaman pembayaran.</div>
            <Button type="submit" className="w-full">Lanjut ke Pembayaran</Button>
          </CardContent></Card>
        </div>
      </form>
    </div>
  );
}


