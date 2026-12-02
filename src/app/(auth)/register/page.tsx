"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/store/app-store";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/components/shared/providers";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [loading, setLoading] = useState(false);
  const register = useAppStore((s) => s.register);
  const router = useRouter();
  const { push } = useToast();
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password.length < 6) return push({ title: "Password terlalu pendek", description: "Minimal 6 karakter.", variant: "error" });
    if (form.password !== form.confirm) return push({ title: "Password tidak sama", variant: "error" });
    setLoading(true);
    const res = register({ name: form.name, email: form.email, phone: form.phone, password: form.password });
    setLoading(false);
    if (!res.ok) return push({ title: "Registrasi gagal", description: res.error, variant: "error" });
    push({ title: "Akun berhasil dibuat", variant: "success" });
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_rgba(22,101,52,0.08),_transparent_50%)] flex items-center justify-center p-4">
      <Card className="w-full max-w-lg">
        <CardContent className="p-7 md:p-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6"><div className="h-9 w-9 rounded-xl bg-primary text-white grid place-items-center font-bold">K</div><span className="font-bold text-slate-800">KosBersih</span></Link>
          <h1 className="text-2xl font-bold text-slate-900">Buat Akun</h1>
          <p className="text-sm text-slate-500 mt-1 mb-6">Daftar untuk mulai memesan layanan KosBersih.</p>
          <form className="space-y-4" onSubmit={onSubmit}>
            <div><Label>Nama Lengkap</Label><Input required value={form.name} onChange={e=>set("name",e.target.value)} placeholder="Nama lengkap" /></div>
            <div><Label>Email</Label><Input required type="email" value={form.email} onChange={e=>set("email",e.target.value)} placeholder="nama@email.com" /></div>
            <div><Label>Nomor HP</Label><Input required value={form.phone} onChange={e=>set("phone",e.target.value)} placeholder="08xxxxxxxxxx" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label>Password</Label><Input required type="password" value={form.password} onChange={e=>set("password",e.target.value)} placeholder="Min. 6 karakter" /></div>
              <div><Label>Konfirmasi</Label><Input required type="password" value={form.confirm} onChange={e=>set("confirm",e.target.value)} placeholder="Ulangi password" /></div>
            </div>
            <Button type="submit" className="w-full" loading={loading}>Daftar</Button>
          </form>
          <p className="mt-6 text-sm text-slate-500 text-center">Sudah punya akun? <Link href="/login" className="text-primary font-medium">Masuk</Link></p>
        </CardContent>
      </Card>
    </div>
  );
}
