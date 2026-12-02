"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Input, Textarea, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone } from "lucide-react";
import { useToast } from "@/components/shared/providers";

export default function KontakPage() {
  const { push } = useToast();
  return (
    <div className="min-h-screen bg-background">
      <section className="section">
        <div className="container-app grid gap-8 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-primary mb-2">KONTAK</p>
            <h1 className="text-4xl font-bold text-slate-900 mb-4">Hubungi tim KosBersih</h1>
            <p className="text-slate-600 leading-7 mb-8">Punya pertanyaan, saran, atau ingin kerja sama? Kirim pesan dan kami akan merespons secepatnya.</p>
            <div className="space-y-4">
              {[{icon:MapPin,t:"Alamat",v:"Depok, Jawa Barat"},{icon:Mail,t:"Email",v:"halo@kosbersih.id"},{icon:Phone,t:"Telepon",v:"0812-0000-0000"}].map(c=>(
                <div key={c.t} className="flex gap-4 items-center rounded-2xl border bg-white p-4"><div className="h-11 w-11 rounded-xl bg-primary-50 text-primary grid place-items-center"><c.icon size={20}/></div><div><div className="text-sm text-slate-500">{c.t}</div><div className="font-medium text-slate-800">{c.v}</div></div></div>
              ))}
            </div>
          </div>
          <Card><CardContent className="p-6 md:p-8">
            <form className="space-y-4" onSubmit={(e)=>{e.preventDefault(); push({title:"Pesan terkirim", description:"Tim KosBersih akan menghubungi Anda.", variant:"success"}); (e.target as HTMLFormElement).reset();}}>
              <div><Label>Nama</Label><Input required placeholder="Nama Anda" /></div>
              <div><Label>Email</Label><Input required type="email" placeholder="nama@email.com" /></div>
              <div><Label>Pesan</Label><Textarea required rows={5} placeholder="Tulis pesan Anda..." /></div>
              <Button type="submit" className="w-full">Kirim Pesan</Button>
            </form>
          </CardContent></Card>
        </div>
      </section>
    </div>
  );
}

