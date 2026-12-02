import { Card, CardContent } from "@/components/ui/card";
import { Target, Heart, Users, ShieldCheck } from "lucide-react";

export default function TentangPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="section">
        <div className="container-app max-w-5xl">
          <div className="max-w-2xl mb-12"><p className="text-sm font-semibold text-primary mb-2">TENTANG KAMI</p><h1 className="text-4xl font-bold text-slate-900 mb-4">KosBersih hadir untuk hidup kos yang lebih nyaman</h1><p className="text-slate-600 leading-7">KosBersih adalah platform pemesanan jasa kebersihan kamar kos berbasis website yang ditujukan untuk mahasiswa dan penghuni kos di sekitar lingkungan kampus. Kami membantu menjaga kamar tetap bersih tanpa mengganggu aktivitas harian.</p></div>
          <div className="grid gap-6 md:grid-cols-2 mb-12">
            {[{icon:Target,title:"Misi Kami",desc:"Mempermudah pelanggan menemukan, memesan, dan memantau layanan kebersihan kamar kos secara transparan dan efisien."},{icon:Heart,title:"Nilai Kami",desc:"Kebersihan, kepercayaan, dan kenyamanan adalah prioritas dalam setiap layanan yang kami berikan."},{icon:Users,title:"Untuk Mahasiswa",desc:"Dirancang untuk penghuni kos yang sibuk kuliah, organisasi, atau kerja dan tetap ingin kamar yang nyaman."},{icon:ShieldCheck,title:"Terpercaya",desc:"Petugas terjadwal, status pesanan jelas, dan dokumentasi pekerjaan tersedia di setiap pesanan."}].map(v=>(
              <Card key={v.title}><CardContent className="p-6 flex gap-4"><div className="h-12 w-12 rounded-xl bg-primary-50 text-primary grid place-items-center shrink-0"><v.icon size={22}/></div><div><h3 className="font-semibold text-slate-800 mb-1">{v.title}</h3><p className="text-sm text-slate-500 leading-6">{v.desc}</p></div></CardContent></Card>
            ))}
          </div>
          <div className="rounded-3xl bg-primary p-8 md:p-10 text-white">
            <h2 className="text-2xl font-bold mb-2">Tagline Kami</h2>
            <p className="text-3xl font-bold text-emerald-100">&quot;Kos Bersih, Hidup Lebih Nyaman.&quot;</p>
          </div>
        </div>
      </section>
    </div>
  );
}


