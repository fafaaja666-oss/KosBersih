import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BadgeCheck, CalendarClock, Camera, CheckCircle2, Clock, MapPin, MessageCircle, ShieldCheck, Sparkles, Star, Wallet } from "lucide-react";


import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { seedServices, seedPlans, seedReviews } from "@/data/seed";

const steps = [
  { icon: Sparkles, title: "Pilih Layanan", desc: "Pilih Basic, Deep, atau Additional Cleaning sesuai kebutuhan kamar." },
  { icon: CalendarClock, title: "Tentukan Jadwal", desc: "Atur tanggal, jam, dan detail lokasi kos Anda dengan mudah." },
  { icon: MapPin, title: "Petugas Datang", desc: "Petugas terjadwal datang dan mengerjakan sesuai standar KosBersih." },
  { icon: CheckCircle2, title: "Kamar Bersih", desc: "Terima dokumentasi hasil kerja dan beri ulasan setelah selesai." },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,_rgba(22,101,52,0.12),_transparent_50%),radial-gradient(ellipse_at_bottom_right,_rgba(22,163,74,0.10),_transparent_45%)]" />
        <div className="container-app grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2">
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-4 py-1.5 text-sm font-medium text-primary mb-6"><ShieldCheck size={16}/> Dipercaya mahasiswa & penghuni kos</div>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
              Kamar Bersih, <span className="text-primary">Pikiran Lebih Tenang.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Nikmati kamar kos yang bersih dan nyaman tanpa harus mengorbankan waktu kuliah dan aktivitasmu. Pesan layanan kebersihan KosBersih dengan mudah.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/booking"><Button size="lg">Pesan Sekarang <ArrowRight size={18}/></Button></Link>
              <Link href="/layanan"><Button size="lg" variant="outline">Lihat Layanan</Button></Link>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-4 max-w-lg">
              {[["500+","Pesanan selesai"],["4.8/5","Rating pelanggan"],["30+","Petugas aktif"]].map(([v,l]) => (
                <div key={l} className="rounded-2xl border bg-white/70 p-4"><div className="text-2xl font-bold text-slate-900">{v}</div><div className="text-xs text-slate-500 mt-1">{l}</div></div>
              ))}
            </div>
          </div>
          <div className="relative animate-fade-up">
            <div className="relative overflow-hidden rounded-[2rem] border bg-white shadow-xl">
              <Image src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=1200&q=80" alt="Kamar kos bersih" width={1200} height={900} className="h-[420px] w-full object-cover md:h-[520px]" priority />
            </div>
            <div className="absolute -bottom-5 -left-2 md:-left-6 rounded-2xl border bg-white p-4 shadow-lg">
              <div className="flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-xl bg-primary-50 text-primary"><Camera size={20}/></div><div><p className="text-sm font-semibold text-slate-800">Before & After</p><p className="text-xs text-slate-500">Dokumentasi tiap pesanan</p></div></div>
            </div>
            <div className="absolute -top-4 right-2 md:right-4 rounded-2xl border bg-white p-4 shadow-lg">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-800"><Star className="fill-amber-400 text-amber-400" size={16}/> 4.9 <span className="font-normal text-slate-500">dari pelanggan</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-app">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold text-primary mb-2">KENAPA KOSBERSIH</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Bersih tanpa ribet, khusus untuk penghuni kos</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { icon: CalendarClock, title: "Pemesanan Mudah", desc: "Booking online dalam hitungan menit." },
              { icon: Wallet, title: "Harga Transparan", desc: "Rincian biaya jelas sebelum bayar." },
              { icon: Clock, title: "Petugas Terjadwal", desc: "Datang sesuai jadwal yang dipilih." },
              { icon: Camera, title: "Dokumentasi Pekerjaan", desc: "Foto before & after setiap pesanan." },
              { icon: BadgeCheck, title: "Layanan Praktis", desc: "Cocok untuk mahasiswa yang sibuk." },
            ].map((f) => (
              <Card key={f.title} className="border-slate-100 hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-primary-50 text-primary"><f.icon size={22}/></div>
                  <h3 className="font-semibold text-slate-800 mb-1">{f.title}</h3>
                  <p className="text-sm leading-6 text-slate-500">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-app">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div><p className="text-sm font-semibold text-primary mb-2">LAYANAN KAMI</p><h2 className="text-3xl md:text-4xl font-bold text-slate-900">Pilih layanan yang sesuai</h2></div>
            <Link href="/layanan" className="text-primary font-medium inline-flex items-center gap-1">Lihat semua <ArrowRight size={16}/></Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {seedServices.map((s) => (
              <Card key={s.id} className="group overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="p-7">
                  <div className="mb-4 inline-flex rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary">{s.category === "additional" ? "Tambahan" : "Populer"}</div>
                  <h3 className="text-xl font-bold text-slate-900">{s.name}</h3>
                  <p className="mt-2 text-sm text-slate-500 leading-6 min-h-[48px]">{s.description}</p>
                  <div className="mt-5 flex items-baseline gap-1"><span className="text-3xl font-bold text-primary">{formatCurrency(s.price)}</span>{s.category === "additional" && <span className="text-sm text-slate-500">/item</span>}</div>
                  <ul className="mt-5 space-y-2.5">
                    {s.features.map((f) => <li key={f} className="flex items-start gap-2 text-sm text-slate-600"><CheckCircle2 size={16} className="mt-0.5 text-primary shrink-0"/>{f}</li>)}
                  </ul>
                  <Link href="/booking" className="mt-7 block"><Button className="w-full" variant={s.category === "deep" ? "primary" : "outline"}>Pilih Layanan</Button></Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-app">
          <div className="text-center mb-12"><p className="text-sm font-semibold text-primary mb-2">CARA KERJA</p><h2 className="text-3xl md:text-4xl font-bold text-slate-900">4 langkah kamar kos kembali bersih</h2></div>
          <div className="grid gap-6 md:grid-cols-4">
            {steps.map((s, i) => (
              <div key={s.title} className="relative rounded-2xl border bg-slate-50/50 p-6">
                <div className="mb-4 flex items-center justify-between"><div className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-white"><s.icon size={22}/></div><span className="text-4xl font-bold text-slate-100">0{i+1}</span></div>
                <h3 className="font-semibold text-slate-800 mb-2">{s.title}</h3>
                <p className="text-sm text-slate-500 leading-6">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-app grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-primary mb-2">PAKET LANGGANAN</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Lebih hemat dengan paket bulanan</h2>
            <p className="text-slate-600 leading-7 mb-6">Atur jadwal pembersihan rutin agar kamar selalu nyaman. Cocok untuk mahasiswa dengan aktivitas padat.</p>
            <div className="space-y-4">
              {seedPlans.map((p) => (
                <div key={p.id} className="flex items-center justify-between rounded-2xl border bg-white p-5">
                  <div><div className="font-semibold text-slate-800">{p.name} <span className="text-slate-400 font-normal">• {p.visitsPerMonth}x/bulan</span></div><div className="text-sm text-slate-500">{p.description}</div></div>
                  <div className="text-right"><div className="font-bold text-primary">{formatCurrency(p.price)}</div><div className="text-xs text-slate-400">/bulan</div></div>
                </div>
              ))}
            </div>
            <Link href="/langganan" className="inline-block mt-6"><Button>Lihat Paket Langganan</Button></Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Image src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80" alt="Cleaning" width={600} height={800} className="h-72 w-full rounded-2xl object-cover" />
            <Image src="https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?w=800&q=80" alt="Clean room" width={600} height={800} className="mt-8 h-72 w-full rounded-2xl object-cover" />
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-app">
          <div className="text-center mb-12"><p className="text-sm font-semibold text-primary mb-2">TESTIMONI</p><h2 className="text-3xl md:text-4xl font-bold text-slate-900">Apa kata pelanggan</h2></div>
          <div className="grid gap-6 md:grid-cols-3">
            {[...seedReviews, { id:"r3", bookingId:"", customerId:"", rating:5, comment:"Booking gampang, petugas ramah, dan hasilnya memuaskan. Cocok buat anak kos!", createdAt: new Date().toISOString() }].map((r, i) => (
              <Card key={r.id + i}>
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-3">{Array.from({length:5}).map((_,j)=><Star key={j} size={16} className={j<r.rating?"fill-amber-400 text-amber-400":"text-slate-200"}/>)}</div>
                  <p className="text-sm text-slate-600 leading-6 mb-4">“{r.comment}”</p>
                  <div className="flex items-center gap-3"><div className="h-9 w-9 rounded-full bg-primary/10 text-primary grid place-items-center font-semibold text-sm">{["N","R","A"][i]}</div><div><div className="text-sm font-medium text-slate-800">{["Nadia","Rizky","Aulia"][i]}</div><div className="text-xs text-slate-500">Penghuni kos</div></div></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-app">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold text-primary mb-2">FAQ</p>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Pertanyaan yang sering ditanyakan</h2>
              <div className="space-y-4">
                {[
                  ["Bagaimana cara memesan layanan?", "Daftar/login, pilih layanan, tentukan jadwal dan alamat kos, lalu lakukan pembayaran."],
                  ["Apakah bisa memilih jadwal sendiri?", "Ya, Anda dapat memilih tanggal dan jam yang tersedia saat booking."],
                  ["Apakah ada dokumentasi hasil pembersihan?", "Ya, petugas mengunggah foto sebelum dan sesudah pembersihan pada pesanan Anda."],
                  ["Metode pembayaran apa yang tersedia?", "Mode demo mendukung simulasi pembayaran. Integrasi QRIS/transfer dapat dikonfigurasi melalui payment gateway."],
                ].map(([q,a]) => (
                  <div key={q} className="rounded-2xl border bg-white p-5"><h4 className="font-semibold text-slate-800 mb-1">{q}</h4><p className="text-sm text-slate-500 leading-6">{a}</p></div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl bg-primary p-8 md:p-10 text-white flex flex-col justify-center">
              <h2 className="text-3xl font-bold mb-3">Siap punya kamar kos yang lebih bersih?</h2>
              <p className="text-emerald-100 leading-7 mb-8">Pesan KosBersih sekarang dan fokus ke kuliah, kerja, atau istirahatmu. Kami yang urus kebersihan kamar.</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/booking"><Button size="lg" className="bg-white text-primary hover:bg-emerald-50">Booking Sekarang</Button></Link>
                <Link href="/kontak"><Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">Hubungi Kami</Button></Link>
              </div>
              <div className="mt-8 flex items-center gap-4 text-sm text-emerald-100"><MessageCircle size={18}/> Chat admin tersedia untuk konsultasi sebelum booking.</div>
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
}



