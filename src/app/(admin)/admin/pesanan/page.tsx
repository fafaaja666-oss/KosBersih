"use client";
import { useState } from "react";
import { Booking, BookingStatus } from "@/types";
import { useAppStore } from "@/store/app-store";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/input";
import { BookingStatusBadge, PaymentStatusBadge } from "@/components/shared/status-badge";
import { formatCurrency, formatDate, bookingStatusMap } from "@/lib/utils";
import { useToast } from "@/components/shared/providers";

const statuses = Object.keys(bookingStatusMap);

export default function AdminPesananPage() {
  const bookings = useAppStore((s) => s.bookings);
  const users = useAppStore((s) => s.users);
  const services = useAppStore((s) => s.services);
  const updateBooking = useAppStore((s) => s.updateBooking);
  const assignEmployee = useAppStore((s) => s.assignEmployee);
  const pushNotif = useAppStore((s) => s.pushNotification);
  const { push } = useToast();
  const employees = users.filter((u) => u.role === "employee" && u.status === "active");
  const [filter, setFilter] = useState("all");
  const filtered = bookings.filter((b) => filter === "all" || b.status === filter);

  const setStatus = (b: Booking, status: BookingStatus) => {
    updateBooking(b.id, { status });
    pushNotif({ userId: b.customerId, title: "Status pesanan diperbarui", message: `Pesanan ${b.code} kini: ${bookingStatusMap[status].label}.`, link: `/pesanan/${b.id}` });
    if (b.employeeId) pushNotif({ userId: b.employeeId, title: "Update pesanan", message: `Pesanan ${b.code} diperbarui ke ${bookingStatusMap[status].label}.`, link: `/petugas/tugas/${b.id}` });
    push({ title: "Status diperbarui", variant: "success" });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"><div><h1 className="text-2xl font-bold text-slate-900">Manajemen Pesanan</h1><p className="text-sm text-slate-500 mt-1">Konfirmasi, tugaskan petugas, dan pantau status pesanan.</p></div><Select value={filter} onChange={e=>setFilter(e.target.value)} className="w-full sm:w-56"><option value="all">Semua status</option>{statuses.map(s=><option key={s} value={s}>{bookingStatusMap[s].label}</option>)}</Select></div>
      <div className="space-y-4">
        {filtered.map((b) => { const c = users.find(u=>u.id===b.customerId); const svc = services.find(s=>s.id===b.serviceId); return (
          <Card key={b.id}><CardContent className="p-5 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div><div className="font-semibold text-slate-800">{b.code} • {svc?.name}</div><div className="text-sm text-slate-500">{c?.name} • {formatDate(b.date)} {b.time} • {b.address}, Kamar {b.roomNumber}</div></div>
              <div className="flex flex-wrap gap-2"><BookingStatusBadge status={b.status}/><PaymentStatusBadge status={b.paymentStatus}/><span className="font-semibold">{formatCurrency(b.total)}</span></div>
            </div>
            <div className="grid sm:grid-cols-3 gap-3">
              <div><div className="text-xs text-slate-500 mb-1">Tugaskan Petugas</div><Select value={b.employeeId||""} onChange={e=>{ if(!e.target.value) return; assignEmployee(b.id, e.target.value); pushNotif({userId:e.target.value,title:"Tugas baru",message:`Anda ditugaskan ke pesanan ${b.code}.`,link:`/petugas/tugas/${b.id}`}); push({title:"Petugas ditugaskan",variant:"success"}); }}><option value="">Pilih petugas</option>{employees.map(e=><option key={e.id} value={e.id}>{e.name}</option>)}</Select></div>
              <div><div className="text-xs text-slate-500 mb-1">Ubah Status</div><Select value={b.status} onChange={e=>setStatus(b, e.target.value as BookingStatus)}>{statuses.map(s=><option key={s} value={s}>{bookingStatusMap[s].label}</option>)}</Select></div>
              <div className="flex items-end gap-2">{b.status==="menunggu_konfirmasi" && <Button size="sm" onClick={()=>setStatus(b,"dikonfirmasi")}>Konfirmasi</Button>}{b.status!=="dibatalkan" && b.status!=="selesai" && <Button size="sm" variant="outline" onClick={()=>{updateBooking(b.id,{status:"dibatalkan", rejectionReason:"Dibatalkan oleh admin"}); pushNotif({userId:b.customerId,title:"Pesanan dibatalkan",message:`Pesanan ${b.code} dibatalkan oleh admin.`,link:`/pesanan/${b.id}`}); push({title:"Pesanan dibatalkan",variant:"success"});}}>Batalkan</Button>}</div>
            </div>
          </CardContent></Card>
        );})}
      </div>
    </div>
  );
}



