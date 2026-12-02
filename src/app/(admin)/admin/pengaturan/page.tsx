"use client";
import { Card, CardContent } from "@/components/ui/card";
import { APP_NAME, DEMO_MODE } from "@/lib/constants";

export default function AdminPengaturanPage() {
  return (
    <div className="space-y-6 max-w-3xl">
      <div><h1 className="text-2xl font-bold text-slate-900">Pengaturan</h1><p className="text-sm text-slate-500 mt-1">Informasi konfigurasi aplikasi.</p></div>
      <Card><CardContent className="p-6 space-y-4 text-sm">
        <div className="flex justify-between py-2 border-b"><span className="text-slate-500">Nama Aplikasi</span><span className="font-medium">{APP_NAME}</span></div>
        <div className="flex justify-between py-2 border-b"><span className="text-slate-500">Mode Demo</span><span className="font-medium">{DEMO_MODE ? "Aktif" : "Nonaktif"}</span></div>
        <div className="flex justify-between py-2 border-b"><span className="text-slate-500">Supabase URL</span><span className="font-medium">{process.env.NEXT_PUBLIC_SUPABASE_URL ? "Terkonfigurasi" : "Belum dikonfigurasi"}</span></div>
        <div className="flex justify-between py-2"><span className="text-slate-500">Payment Gateway</span><span className="font-medium">Simulasi (siap integrasi)</span></div>
      </CardContent></Card>
      <Card><CardContent className="p-6 text-sm text-slate-600 leading-6">
        <h3 className="font-semibold text-slate-800 mb-2">Catatan Konfigurasi</h3>
        <p>Untuk produksi, isi <code className="bg-slate-100 px-1 rounded">NEXT_PUBLIC_SUPABASE_URL</code>, <code className="bg-slate-100 px-1 rounded">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, dan <code className="bg-slate-100 px-1 rounded">SUPABASE_SERVICE_ROLE_KEY</code> di <code className="bg-slate-100 px-1 rounded">.env.local</code>. Payment gateway (QRIS/transfer bank) memerlukan kredensial provider dan webhook server-side.</p>
      </CardContent></Card>
    </div>
  );
}
