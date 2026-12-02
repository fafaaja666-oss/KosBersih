"use client";
import { useMemo } from "react";
import { useAppStore, useCurrentUser } from "@/store/app-store";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatCurrency, formatDate } from "@/lib/utils";
import { useToast } from "@/components/shared/providers";

export default function LanggananPage() {
  const user = useCurrentUser();
  const allPlans = useAppStore((s) => s.plans);
  const plans = useMemo(() => allPlans.filter((p) => p.active), [allPlans]);
  const sub = useAppStore((s) => s.subscriptions.find((x) => x.customerId === user?.id && x.status === "active"));
  const currentPlan = plans.find((p) => p.id === sub?.planId) || useAppStore.getState().plans.find(p=>p.id===sub?.planId);
  const subscribe = useAppStore((s) => s.subscribe);
  const pushNotif = useAppStore((s) => s.pushNotification);
  const { push } = useToast();
  const handle = (planId: string) => {
    if (!user) return;
    subscribe(user.id, planId);
    pushNotif({ userId: user.id, title: "Langganan aktif", message: "Paket langganan Anda berhasil diaktifkan.", link: "/langganan" });
    push({ title: "Langganan berhasil", variant: "success" });
  };
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-slate-900">Paket Langganan</h1><p className="text-sm text-slate-500 mt-1">Pilih paket pembersihan rutin dengan harga lebih hemat.</p></div>
      {sub && <Card className="border-primary/30 bg-primary-50/40"><CardContent className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"><div><div className="text-sm text-slate-500">Langganan aktif</div><div className="font-semibold text-slate-900">{currentPlan?.name} • {sub.remainingVisits} kunjungan tersisa</div><div className="text-xs text-slate-500">Berakhir {formatDate(sub.endDate)}</div></div><span className="inline-flex rounded-full bg-emerald-100 text-emerald-700 px-3 py-1 text-xs font-medium w-fit">Aktif</span></CardContent></Card>}
      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((p) => (
          <Card key={p.id} className={sub?.planId===p.id?"border-primary shadow-md":""}>
            <CardContent className="p-7">
              <h3 className="text-xl font-bold text-slate-900">{p.name}</h3>
              <p className="text-sm text-slate-500 mt-1">{p.description}</p>
              <div className="mt-4 text-3xl font-bold text-primary">{formatCurrency(p.price)}<span className="text-sm font-normal text-slate-500">/bulan</span></div>
              <ul className="mt-5 space-y-2 text-sm text-slate-600">{p.benefits.map(b=><li key={b} className="flex gap-2"><span className="text-primary">•</span>{b}</li>)}</ul>
              <Button className="w-full mt-7" variant={sub?.planId===p.id?"secondary":"primary"} onClick={()=>handle(p.id)}>{sub?.planId===p.id?"Perpanjang / Aktifkan Ulang":"Pilih Paket"}</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
