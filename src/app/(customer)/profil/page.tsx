"use client";
import { useState } from "react";
import { useAppStore, useCurrentUser } from "@/store/app-store";
import { Card, CardContent } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/shared/providers";

export default function ProfilPage() {
  const user = useCurrentUser();
  const updateProfile = useAppStore((s) => s.updateProfile);
  const { push } = useToast();
  const [form, setForm] = useState({ name: user?.name || "", phone: user?.phone || "", address: user?.address || "", roomNumber: user?.roomNumber || "" });
  if (!user) return null;
  const save = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(user.id, form);
    push({ title: "Profil diperbarui", variant: "success" });
  };
  return (
    <div className="max-w-2xl space-y-6">
      <div><h1 className="text-2xl font-bold text-slate-900">Profil Saya</h1><p className="text-sm text-slate-500 mt-1">Kelola informasi akun Anda.</p></div>
      <Card><CardContent className="p-6">
        <form onSubmit={save} className="space-y-4">
          <div><Label>Nama Lengkap</Label><Input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required /></div>
          <div><Label>Email</Label><Input value={user.email} disabled className="bg-slate-50" /></div>
          <div><Label>Nomor HP</Label><Input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} /></div>
          <div><Label>Alamat Kos</Label><Input value={form.address} onChange={e=>setForm({...form,address:e.target.value})} /></div>
          <div><Label>Nomor Kamar Default</Label><Input value={form.roomNumber} onChange={e=>setForm({...form,roomNumber:e.target.value})} /></div>
          <Button type="submit">Simpan Perubahan</Button>
        </form>
      </CardContent></Card>
    </div>
  );
}
