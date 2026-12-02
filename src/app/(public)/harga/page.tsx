import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { seedServices, seedPlans, seedAddOns } from "@/data/seed";

export default function HargaPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="section">
        <div className="container-app">
          <div className="text-center max-w-2xl mx-auto mb-12"><p className="text-sm font-semibold text-primary mb-2">HARGA</p><h1 className="text-4xl font-bold text-slate-900 mb-4">Harga transparan, tanpa biaya tersembunyi</h1><p className="text-slate-600">Semua harga ditampilkan di awal. Pilih layanan sekali pakai atau paket langganan bulanan.</p></div>
          <div className="grid gap-6 md:grid-cols-3 mb-16">
            {seedServices.filter(s=>s.category!=="additional").map((s) => (
              <Card key={s.id} className={s.category==="deep"?"border-primary shadow-md":""}>
                <CardContent className="p-7">
                  {s.category==="deep" && <div className="mb-3 inline-flex rounded-full bg-primary text-white px-3 py-1 text-xs font-semibold">Paling Lengkap</div>}
                  <h2 className="text-xl font-bold text-slate-900">{s.name}</h2>
                  <div className="mt-3 text-4xl font-bold text-primary">{formatCurrency(s.price)}</div>
                  <p className="text-sm text-slate-500 mt-2 mb-6">{s.description}</p>
                  <ul className="space-y-2.5 mb-7">{s.features.map(f=><li key={f} className="flex gap-2 text-sm text-slate-600"><CheckCircle2 size={16} className="text-primary mt-0.5"/>{f}</li>)}</ul>
                  <Link href="/booking"><Button className="w-full" variant={s.category==="deep"?"primary":"outline"}>Pesan Sekarang</Button></Link>
                </CardContent>
              </Card>
            ))}
            <Card>
              <CardContent className="p-7">
                <h2 className="text-xl font-bold text-slate-900">Additional Cleaning</h2>
                <div className="mt-3 text-4xl font-bold text-primary">Mulai {formatCurrency(15000)}</div>
                <p className="text-sm text-slate-500 mt-2 mb-6">Tambahan pekerjaan sesuai kebutuhan kamar.</p>
                <ul className="space-y-2.5 mb-7">{seedAddOns.map(a=><li key={a.id} className="flex justify-between text-sm text-slate-600"><span className="flex gap-2"><CheckCircle2 size={16} className="text-primary mt-0.5"/>{a.name}</span><span className="font-medium">{formatCurrency(a.price)}</span></li>)}</ul>
                <Link href="/booking"><Button className="w-full" variant="outline">Tambah ke Booking</Button></Link>
              </CardContent>
            </Card>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">Paket Langganan Bulanan</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {seedPlans.map((p)=>(
              <Card key={p.id}>
                <CardContent className="p-7">
                  <h3 className="text-lg font-bold text-slate-900">{p.name}</h3>
                  <p className="text-sm text-slate-500">{p.visitsPerMonth}x pembersihan / bulan</p>
                  <div className="mt-3 text-3xl font-bold text-primary">{formatCurrency(p.price)}<span className="text-sm font-normal text-slate-500">/bln</span></div>
                  <ul className="mt-5 space-y-2">{p.benefits.map(b=><li key={b} className="flex gap-2 text-sm text-slate-600"><CheckCircle2 size={16} className="text-primary mt-0.5"/>{b}</li>)}</ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

