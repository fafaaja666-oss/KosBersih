"use client";
import { useState } from "react";
import { SubscriptionPlan } from "@/types";
import { useAppStore } from "@/store/app-store";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { formatCurrency, formatDate } from "@/lib/utils";
import { useToast } from "@/components/shared/providers";

export default function AdminLanggananPage() {
  const plans = useAppStore((s) => s.plans);
  const subs = useAppStore((s) => s.subscriptions);
  const users = useAppStore((s) => s.users);
  const upsertPlan = useAppStore((s) => s.upsertPlan);
  const { push } = useToast();
  const [editing, setEditing] = useState<string|null>(null);
  const [draft, setDraft] = useState<SubscriptionPlan | null>(null);
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-slate-900">Manajemen Langganan</h1><p className="text-sm text-slate-500 mt-1">Kelola paket dan pelanggan berlangganan.</p></div>
      <div className="grid gap-4 md:grid-cols-3">
        {plans.map(p => (
          <Card key={p.id}><CardContent className="p-5">
            {editing===p.id && draft ? <div className="space-y-3"><div><Label>Nama</Label><Input value={draft.name} onChange={e=>setDraft({...draft,name:e.target.value})}/></div><div><Label>Harga</Label><Input type="number" value={draft.price} onChange={e=>setDraft({...draft,price:Number(e.target.value)})}/></div><div><Label>Kunjungan/bulan</Label><Input type="number" value={draft.visitsPerMonth} onChange={e=>setDraft({...draft,visitsPerMonth:Number(e.target.value)})}/></div><div className="flex gap-2"><Button size="sm" onClick={()=>{upsertPlan(draft);setEditing(null);push({title:"Paket disimpan",variant:"success"});}}>Simpan</Button><Button size="sm" variant="outline" onClick={()=>setEditing(null)}>Batal</Button></div></div>
            : <><div className="font-semibold text-slate-800">{p.name}</div><div className="text-primary font-bold text-xl mt-1">{formatCurrency(p.price)}<span className="text-sm font-normal text-slate-500">/bln</span></div><div className="text-sm text-slate-500 mt-1">{p.visitsPerMonth}x/bulan</div><Button size="sm" variant="outline" className="mt-4" onClick={()=>{setEditing(p.id);setDraft({...p});}}>Edit</Button></>}
          </CardContent></Card>
        ))}
      </div>
      <Card><div className="p-5 border-b font-semibold text-slate-800">Pelanggan Berlangganan</div><CardContent className="p-0 overflow-x-auto">
        <table className="w-full text-sm"><thead className="bg-slate-50 text-slate-500"><tr><th className="p-4 text-left">Pelanggan</th><th className="p-4 text-left">Paket</th><th className="p-4 text-left">Sisa</th><th className="p-4 text-left">Berakhir</th><th className="p-4 text-left">Status</th></tr></thead>
        <tbody className="divide-y">{subs.map(s=>{ const c=users.find(u=>u.id===s.customerId); const p=plans.find(x=>x.id===s.planId); return <tr key={s.id}><td className="p-4">{c?.name}</td><td className="p-4">{p?.name}</td><td className="p-4">{s.remainingVisits}x</td><td className="p-4">{formatDate(s.endDate)}</td><td className="p-4"><span className="px-2 py-1 rounded-full text-xs bg-emerald-100 text-emerald-700">{s.status}</span></td></tr>; })}</tbody></table>
      </CardContent></Card>
    </div>
  );
}



