import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { seedServices } from "@/data/seed";

export default function LayananPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="section">
        <div className="container-app">
          <div className="max-w-2xl mb-12"><p className="text-sm font-semibold text-primary mb-2">LAYANAN</p><h1 className="text-4xl font-bold text-slate-900 mb-4">Layanan kebersihan untuk kamar kos Anda</h1><p className="text-slate-600 leading-7">Pilih paket yang sesuai kebutuhan, dari pembersihan rutin hingga deep cleaning menyeluruh.</p></div>
          <div className="grid gap-6 md:grid-cols-3">
            {seedServices.map((s) => (
              <Card key={s.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-7">
                  <h2 className="text-2xl font-bold text-slate-900">{s.name}</h2>
                  <p className="mt-2 text-slate-500 leading-6 min-h-[48px]">{s.description}</p>
                  <div className="mt-5 text-3xl font-bold text-primary">{formatCurrency(s.price)}{s.category==="additional"&&<span className="text-base font-normal text-slate-500"> /item</span>}</div>
                  <ul className="mt-6 space-y-3">{s.features.map(f => <li key={f} className="flex gap-2 text-sm text-slate-600"><CheckCircle2 size={16} className="mt-0.5 text-primary shrink-0"/>{f}</li>)}</ul>
                  <Link href={`/booking?service=${s.id}`} className="block mt-8"><Button className="w-full">Pesan {s.name}</Button></Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

