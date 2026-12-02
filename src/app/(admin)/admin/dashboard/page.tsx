"use client";
import { useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { useAppStore } from "@/store/app-store";
import { formatCurrency } from "@/lib/utils";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from "recharts";
import { Users, UserCog, ClipboardList, CheckCircle2, Wallet, Clock } from "lucide-react";
import { BookingStatusBadge } from "@/components/shared/status-badge";
import Link from "next/link";

export default function AdminDashboard() {
  const users = useAppStore((s) => s.users);
  const bookings = useAppStore((s) => s.bookings);
  const payments = useAppStore((s) => s.payments);
  const services = useAppStore((s) => s.services);
  const customers = users.filter(u=>u.role==="customer");
  const employees = users.filter(u=>u.role==="employee");
  const active = bookings.filter(b=>!["selesai","dibatalkan"].includes(b.status));
  const done = bookings.filter(b=>b.status==="selesai");
  const revenue = payments.filter(p=>p.status==="paid").reduce((a,b)=>a+b.amount,0);

  const chartData = useMemo(() => {
    const days = Array.from({length:7}).map((_,i)=>{ const d=new Date(); d.setDate(d.getDate()-(6-i)); return d; });
    return days.map(d=>{
      const key = d.toISOString().slice(0,10);
      const dayBookings = bookings.filter(b=>b.createdAt.slice(0,10)===key);
      const dayRev = payments.filter(p=>p.status==="paid" && p.createdAt.slice(0,10)===key).reduce((a,b)=>a+b.amount,0);
      return { name: d.toLocaleDateString("id-ID",{weekday:"short"}), pesanan: dayBookings.length, pendapatan: dayRev };
    });
  }, [bookings, payments]);

  const stats = [
    {label:"Pelanggan", value:customers.length, icon:Users, color:"text-blue-600 bg-blue-50"},
    {label:"Petugas", value:employees.length, icon:UserCog, color:"text-violet-600 bg-violet-50"},
    {label:"Total Pesanan", value:bookings.length, icon:ClipboardList, color:"text-amber-600 bg-amber-50"},
    {label:"Pesanan Aktif", value:active.length, icon:Clock, color:"text-orange-600 bg-orange-50"},
    {label:"Selesai", value:done.length, icon:CheckCircle2, color:"text-emerald-600 bg-emerald-50"},
    {label:"Pendapatan", value:formatCurrency(revenue), icon:Wallet, color:"text-primary bg-primary-50"},
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
        {stats.map(s=> <Card key={s.label}><CardContent className="p-4"><div className={`h-10 w-10 rounded-xl grid place-items-center mb-3 ${s.color}`}><s.icon size={18}/></div><div className="text-xl font-bold text-slate-900">{s.value}</div><div className="text-xs text-slate-500">{s.label}</div></CardContent></Card>)}
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card><div className="p-5 border-b font-semibold text-slate-800">Pendapatan 7 Hari Terakhir</div><CardContent className="p-5 h-72"><ResponsiveContainer width="100%" height="100%"><LineChart data={chartData}><CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb"/><XAxis dataKey="name" fontSize={12}/><YAxis fontSize={12} tickFormatter={(v)=>`${v/1000}k`}/><Tooltip formatter={(v)=>formatCurrency(Number(v || 0))}/><Line type="monotone" dataKey="pendapatan" stroke="#166534" strokeWidth={3} dot={{r:3}} /></LineChart></ResponsiveContainer></CardContent></Card>
        <Card><div className="p-5 border-b font-semibold text-slate-800">Jumlah Pesanan 7 Hari Terakhir</div><CardContent className="p-5 h-72"><ResponsiveContainer width="100%" height="100%"><BarChart data={chartData}><CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb"/><XAxis dataKey="name" fontSize={12}/><YAxis fontSize={12} allowDecimals={false}/><Tooltip/><Bar dataKey="pesanan" fill="#16a34a" radius={[6,6,0,0]} /></BarChart></ResponsiveContainer></CardContent></Card>
      </div>
      <Card><div className="p-5 border-b flex justify-between items-center"><span className="font-semibold text-slate-800">Pesanan Terbaru</span><Link href="/admin/pesanan" className="text-sm text-primary">Kelola</Link></div><CardContent className="p-0 overflow-x-auto">
        <table className="w-full text-sm"><thead className="bg-slate-50 text-slate-500"><tr><th className="text-left p-4">Kode</th><th className="text-left p-4">Pelanggan</th><th className="text-left p-4">Layanan</th><th className="text-left p-4">Total</th><th className="text-left p-4">Status</th></tr></thead>
        <tbody className="divide-y">{bookings.slice(0,6).map(b=>{ const c=users.find(u=>u.id===b.customerId); const svc=services.find(s=>s.id===b.serviceId); return <tr key={b.id}><td className="p-4 font-medium">{b.code}</td><td className="p-4">{c?.name}</td><td className="p-4">{svc?.name}</td><td className="p-4">{formatCurrency(b.total)}</td><td className="p-4"><BookingStatusBadge status={b.status}/></td></tr>; })}</tbody></table>
      </CardContent></Card>
    </div>
  );
}


