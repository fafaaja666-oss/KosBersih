"use client";
import { useMemo, useState } from "react";
import { useAppStore } from "@/store/app-store";
import { Card, CardContent } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";

export default function AdminLaporanPage() {
  const bookings = useAppStore((s) => s.bookings);
  const payments = useAppStore((s) => s.payments);
  const services = useAppStore((s) => s.services);
  const users = useAppStore((s) => s.users);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const filtered = useMemo(() => bookings.filter(b => {
    const d = b.date;
    if (from && d < from) return false;
    if (to && d > to) return false;
    return true;
  }), [bookings, from, to]);
  const paid = payments.filter(p => p.status === "paid" && filtered.some(b=>b.id===p.bookingId));
  const revenue = paid.reduce((a,b)=>a+b.amount,0);
  const byService = services.map(s => ({ name: s.name, count: filtered.filter(b=>b.serviceId===s.id).length })).sort((a,b)=>b.count-a.count);
  const byEmployee = users.filter(u=>u.role==="employee").map(e => ({ name: e.name, count: filtered.filter(b=>b.employeeId===e.id && b.status==="selesai").length }));

  const exportCsv = () => {
    const rows = [["Kode","Pelanggan","Layanan","Tanggal","Status","Total"], ...filtered.map(b=>[b.code, users.find(u=>u.id===b.customerId)?.name||"", services.find(s=>s.id===b.serviceId)?.name||"", b.date, b.status, String(b.total)])];
    const csv = rows.map(r=>r.map(x=>`"${String(x).replace(/"/g,'""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], {type:"text/csv;charset=utf-8;"});
    const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href=url; a.download="laporan-kosbersih.csv"; a.click(); URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"><div><h1 className="text-2xl font-bold text-slate-900">Laporan</h1><p className="text-sm text-slate-500 mt-1">Rekap pendapatan, pesanan, dan performa operasional.</p></div><Button variant="outline" onClick={exportCsv}>Ekspor CSV</Button></div>
      <Card><CardContent className="p-5 grid sm:grid-cols-4 gap-3 items-end"><div><Label>Dari Tanggal</Label><Input type="date" value={from} onChange={e=>setFrom(e.target.value)}/></div><div><Label>Sampai Tanggal</Label><Input type="date" value={to} onChange={e=>setTo(e.target.value)}/></div><div className="text-sm text-slate-500">Filter berdasarkan tanggal layanan.</div></CardContent></Card>
      <div className="grid gap-4 sm:grid-cols-3">
        <Card><CardContent className="p-5"><div className="text-sm text-slate-500">Pendapatan</div><div className="text-2xl font-bold text-primary">{formatCurrency(revenue)}</div></CardContent></Card>
        <Card><CardContent className="p-5"><div className="text-sm text-slate-500">Pesanan</div><div className="text-2xl font-bold text-slate-900">{filtered.length}</div></CardContent></Card>
        <Card><CardContent className="p-5"><div className="text-sm text-slate-500">Selesai</div><div className="text-2xl font-bold text-slate-900">{filtered.filter(b=>b.status==="selesai").length}</div></CardContent></Card>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card><div className="p-5 border-b font-semibold">Layanan Paling Diminati</div><CardContent className="p-5 space-y-3">{byService.map(s=><div key={s.name} className="flex items-center justify-between text-sm"><span>{s.name}</span><span className="font-medium">{s.count} pesanan</span></div>)}</CardContent></Card>
        <Card><div className="p-5 border-b font-semibold">Performa Petugas (Selesai)</div><CardContent className="p-5 space-y-3">{byEmployee.map(e=><div key={e.name} className="flex items-center justify-between text-sm"><span>{e.name}</span><span className="font-medium">{e.count} pekerjaan</span></div>)}</CardContent></Card>
      </div>
    </div>
  );
}
