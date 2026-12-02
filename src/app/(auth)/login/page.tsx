"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/store/app-store";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/components/shared/providers";
import { DEMO_ACCOUNTS } from "@/lib/constants";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const login = useAppStore((s) => s.login);
  const router = useRouter();
  const { push } = useToast();

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = login(email, password);
    setLoading(false);
    if (!res.ok) return push({ title: "Login gagal", description: res.error, variant: "error" });
    const user = useAppStore.getState().users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    push({ title: "Berhasil masuk", variant: "success" });
    const dest = user?.role === "admin" ? "/admin/dashboard" : user?.role === "employee" ? "/petugas/dashboard" : "/dashboard";
    router.push(dest);
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_rgba(22,101,52,0.08),_transparent_50%)] flex items-center justify-center p-4">
      <div className="w-full max-w-5xl grid md:grid-cols-2 gap-6 items-stretch">
        <div className="hidden md:flex flex-col justify-center rounded-3xl bg-primary p-10 text-white">
          <Link href="/" className="flex items-center gap-2 mb-10"><div className="h-10 w-10 rounded-xl bg-white text-primary grid place-items-center font-bold">K</div><span className="font-bold text-lg">KosBersih</span></Link>
          <h1 className="text-4xl font-bold leading-tight mb-4">Selamat datang kembali.</h1>
          <p className="text-emerald-100 leading-7 mb-8">Kelola pesanan, pantau petugas, dan nikmati kamar kos yang bersih dengan KosBersih.</p>
          <div className="space-y-3">
            <p className="text-sm font-medium text-emerald-100">Akun demo cepat:</p>
            {DEMO_ACCOUNTS.map((a) => (
              <button key={a.email} onClick={() => { setEmail(a.email); setPassword(a.password); }} className="w-full text-left rounded-xl bg-white/10 hover:bg-white/15 px-4 py-3 transition">
                <div className="text-sm font-medium">{a.name}</div>
                <div className="text-xs text-emerald-100">{a.email} / {a.password}</div>
              </button>
            ))}
          </div>
        </div>
        <Card className="self-center">
          <CardContent className="p-7 md:p-8">
            <div className="mb-6"><h2 className="text-2xl font-bold text-slate-900">Masuk</h2><p className="text-sm text-slate-500 mt-1">Masuk ke akun KosBersih Anda</p></div>
            <form className="space-y-4" onSubmit={onSubmit}>
              <div><Label>Email</Label><Input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nama@email.com" /></div>
              <div><Label>Password</Label><Input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" /></div>
              <Button type="submit" className="w-full" loading={loading}>Masuk</Button>
            </form>
            <div className="mt-5 md:hidden space-y-2">
              <p className="text-xs text-slate-500">Akun demo:</p>
              {DEMO_ACCOUNTS.map((a) => <button key={a.email} onClick={() => { setEmail(a.email); setPassword(a.password); }} className="block w-full text-left text-xs rounded-lg bg-slate-50 px-3 py-2 text-slate-600">{a.role}: {a.email} / {a.password}</button>)}
            </div>
            <p className="mt-6 text-sm text-slate-500 text-center">Belum punya akun? <Link href="/register" className="text-primary font-medium">Daftar</Link></p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
