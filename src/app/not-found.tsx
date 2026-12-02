import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-background">
      <div className="text-center">
        <div className="text-6xl font-bold text-primary mb-2">404</div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Halaman tidak ditemukan</h1>
        <p className="text-slate-500 mb-6">Halaman yang Anda cari tidak tersedia.</p>
        <Link href="/"><Button>Kembali ke Beranda</Button></Link>
      </div>
    </div>
  );
}
