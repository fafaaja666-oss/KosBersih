"use client";
import { useAppStore } from "@/store/app-store";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PaymentStatusBadge } from "@/components/shared/status-badge";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import { useToast } from "@/components/shared/providers";
import { Payment } from "@/types";

export default function AdminPembayaranPage() {
  const payments = useAppStore((s) => s.payments);
  const bookings = useAppStore((s) => s.bookings);
  const users = useAppStore((s) => s.users);
  const updatePayment = useAppStore((s) => s.updatePayment);
  const updateBooking = useAppStore((s) => s.updateBooking);
  const pushNotif = useAppStore((s) => s.pushNotification);
  const { push } = useToast();
  const verify = (p: Payment) => {
    updatePayment(p.id, { status: "paid", paidAt: new Date().toISOString() });
    updateBooking(p.bookingId, { paymentStatus: "paid", status: "menunggu_konfirmasi" });
    pushNotif({ userId: p.customerId, title: "Pembayaran diverifikasi", message: "Pembayaran Anda telah diverifikasi admin.", link: `/pesanan/${p.bookingId}` });
    push({ title: "Pembayaran diverifikasi", variant: "success" });
  };
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-slate-900">Manajemen Pembayaran</h1><p className="text-sm text-slate-500 mt-1">Verifikasi pembayaran dan pantau transaksi.</p></div>
      <Card><CardContent className="p-0 overflow-x-auto">
        <table className="w-full text-sm"><thead className="bg-slate-50 text-slate-500"><tr><th className="p-4 text-left">Pesanan</th><th className="p-4 text-left">Pelanggan</th><th className="p-4 text-left">Metode</th><th className="p-4 text-left">Jumlah</th><th className="p-4 text-left">Status</th><th className="p-4 text-left">Waktu</th><th className="p-4 text-left">Aksi</th></tr></thead>
        <tbody className="divide-y">{payments.map(p=>{ const b = bookings.find(x=>x.id===p.bookingId); const c = users.find(u=>u.id===p.customerId); return (
          <tr key={p.id}><td className="p-4 font-medium">{b?.code || p.bookingId}</td><td className="p-4">{c?.name}</td><td className="p-4 uppercase">{p.method.replace("_"," ")}</td><td className="p-4">{formatCurrency(p.amount)}</td><td className="p-4"><PaymentStatusBadge status={p.status}/></td><td className="p-4">{formatDateTime(p.createdAt)}</td><td className="p-4">{p.status!=="paid" && <Button size="sm" onClick={()=>verify(p)}>Verifikasi</Button>}</td></tr>
        );})}</tbody></table>
      </CardContent></Card>
    </div>
  );
}


