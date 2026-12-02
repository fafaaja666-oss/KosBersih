"use client";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { useAppStore, useCurrentUser } from "@/store/app-store";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { useToast } from "@/components/shared/providers";

export default function PembayaranPage() {
  const { id } = useParams<{id:string}>();
  const user = useCurrentUser();
  const booking = useAppStore((s) => s.bookings.find((b) => b.id === id));
  const svc = useAppStore((s) => s.services.find((x) => x.id === booking?.serviceId));
  const createPayment = useAppStore((s) => s.createPayment);
  const updateBooking = useAppStore((s) => s.updateBooking);
  const pushNotif = useAppStore((s) => s.pushNotification);
  const router = useRouter();
  const { push } = useToast();
  const [method, setMethod] = useState<"qris"|"transfer_bank"|"demo">("qris");
  const [loading, setLoading] = useState(false);
  if (!booking || booking.customerId !== user?.id) return <div>Pesanan tidak ditemukan.</div>;
  if (booking.paymentStatus === "paid") return <div className="max-w-lg"><Card><CardContent className="p-8 text-center"><div className="text-5xl mb-3">✅</div><h1 className="text-xl font-bold text-slate-900">Pembayaran sudah lunas</h1><p className="text-slate-500 mt-2 mb-5">Pesanan {booking.code} telah dibayar.</p><Button onClick={()=>router.push(`/pesanan/${booking.id}`)}>Lihat Pesanan</Button></CardContent></Card></div>;

  const pay = () => {
    setLoading(true);
    setTimeout(() => {
      createPayment({ bookingId: booking.id, customerId: user!.id, amount: booking.total, method, status: "paid", paidAt: new Date().toISOString() });
      updateBooking(booking.id, { paymentStatus: "paid", paymentMethod: method, status: "menunggu_konfirmasi" });
      pushNotif({ userId: user!.id, title: "Pembayaran berhasil", message: `Pembayaran pesanan ${booking.code} berhasil dikonfirmasi.`, link: `/pesanan/${booking.id}` });
      const admin = useAppStore.getState().users.find(u=>u.role==="admin");
      if (admin) pushNotif({ userId: admin.id, title: "Pembayaran masuk", message: `Pembayaran ${booking.code} sebesar ${formatCurrency(booking.total)} telah diterima.`, link: "/admin/pembayaran" });
      push({ title: "Pembayaran berhasil", variant: "success" });
      setLoading(false);
      router.push(`/pesanan/${booking.id}`);
    }, 900);
  };

  return (
    <div className="max-w-4xl grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <div><h1 className="text-2xl font-bold text-slate-900">Pembayaran</h1><p className="text-sm text-slate-500 mt-1">Selesaikan pembayaran untuk pesanan {booking.code}.</p></div>
        <Card><CardContent className="p-6 space-y-4">
          <h3 className="font-semibold text-slate-800">Metode Pembayaran</h3>
          {[{id:"qris",name:"QRIS",desc:"Scan QR dengan aplikasi e-wallet/banking (simulasi demo)"},{id:"transfer_bank",name:"Transfer Bank",desc:"Transfer manual dan unggah bukti (simulasi demo)"},{id:"demo",name:"Simulasi Demo",desc:"Konfirmasi pembayaran instan untuk presentasi"}].map(m=>(
            <label key={m.id} className={`flex gap-3 rounded-xl border p-4 cursor-pointer ${method===m.id?"border-primary bg-primary-50":""}`}>
              <input type="radio" name="method" checked={method===m.id} onChange={()=>setMethod(m.id as "qris"|"transfer_bank"|"demo")} className="mt-1 accent-emerald-600"/>
              <div><div className="font-medium text-slate-800">{m.name}</div><div className="text-sm text-slate-500">{m.desc}</div></div>
            </label>
          ))}
          {method==="qris" && <div className="rounded-xl border bg-slate-50 p-6 text-center"><div className="mx-auto mb-3 h-40 w-40 rounded-xl bg-white border grid place-items-center text-slate-400 text-sm">QRIS Demo</div><p className="text-xs text-slate-500">Mode demo: QR bersifat simulasi. Integrasi QRIS gateway dapat dikonfigurasi saat produksi.</p></div>}
          {method==="transfer_bank" && <div className="rounded-xl border bg-slate-50 p-4 text-sm text-slate-600"><p className="font-medium text-slate-800 mb-1">Transfer ke:</p><p>BCA 1234567890 a.n. KosBersih</p><p className="text-xs text-slate-500 mt-2">Mode demo: klik &quot;Konfirmasi Pembayaran&quot; untuk simulasi verifikasi.</p></div>}
        </CardContent></Card>
      </div>
      <div><Card className="sticky top-24"><CardContent className="p-6 space-y-3">
        <h3 className="font-semibold text-slate-800">Ringkasan</h3>
        <div className="text-sm space-y-2"><div className="flex justify-between"><span className="text-slate-500">Pesanan</span><span>{booking.code}</span></div><div className="flex justify-between"><span className="text-slate-500">Layanan</span><span>{svc?.name}</span></div><div className="flex justify-between font-semibold border-t pt-2"><span>Total</span><span className="text-primary">{formatCurrency(booking.total)}</span></div></div>
        <Button className="w-full" onClick={pay} loading={loading}>Konfirmasi Pembayaran</Button>
        <p className="text-[11px] text-slate-400">Mode demo: tidak ada transaksi uang nyata.</p>
      </CardContent></Card></div>
    </div>
  );
}

