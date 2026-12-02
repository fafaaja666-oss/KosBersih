import Link from "next/link";
import { APP_NAME } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t bg-slate-950 text-slate-300">
      <div className="container-app grid gap-10 py-14 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary font-bold text-white">K</div>
            <span className="text-lg font-semibold text-white">{APP_NAME}</span>
          </div>
          <p className="text-sm leading-6 text-slate-400">Platform pemesanan jasa kebersihan kamar kos untuk mahasiswa dan penghuni kos di sekitar kampus.</p>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-white">Navigasi</h4>
          <div className="flex flex-col gap-2 text-sm">
            <Link href="/layanan" className="hover:text-white">Layanan</Link>
            <Link href="/harga" className="hover:text-white">Harga</Link>
            <Link href="/tentang-kami" className="hover:text-white">Tentang Kami</Link>
            <Link href="/kontak" className="hover:text-white">Kontak</Link>
          </div>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-white">Layanan</h4>
          <div className="flex flex-col gap-2 text-sm">
            <span>Basic Cleaning</span><span>Deep Cleaning</span><span>Additional Cleaning</span><span>Paket Langganan</span>
          </div>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-white">Kontak</h4>
          <div className="flex flex-col gap-2 text-sm text-slate-400">
            <span>Depok, Jawa Barat</span><span>halo@kosbersih.id</span><span>0812-0000-0000</span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-500">© {new Date().getFullYear()} {APP_NAME}. Semua hak dilindungi.</div>
    </footer>
  );
}
