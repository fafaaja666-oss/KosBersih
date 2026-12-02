"use client";
import { useState } from "react";
import { useAppStore, useCurrentUser } from "@/store/app-store";
import { Card, CardContent } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/shared/providers";

export default function PetugasProfilPage() {
  const user = useCurrentUser();
  const updateProfile = useAppStore((s) => s.updateProfile);
  const { push } = useToast();
  const [form, setForm] = useState({ name: user?.name || "", phone: user?.phone || "", address: user?.address || "" });
  if (!user) return null;
  return (
    <div className="max-w-2xl space-y-6">
      <div><h1 className="text-2xl font-bold text-slate-900">Profil Petugas</h1><p className="text-sm text-slate-500 mt-1">Kelola informasi akun Anda.</p></div>
      <Card><CardContent className="p-6"><form className="space-y-4" onSubmit={(e)=>{e.preventDefault(); updateProfile(user.id, form); push({title:"Profil diperbarui", variant:"success"});}}>
        <div><Label>Nama</Label><Input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/></div>
        <div><Label>Email</Label><Input value={user.email} disabled className="bg-slate-50"/></div>
        <div><Label>Telepon</Label><Input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></div>
        <div><Label>Alamat</Label><Input value={form.address} onChange={e=>setForm({...form,address:e.target.value})}/></div>
        <Button type="submit">Simpan Perubahan</Button>
      </form></CardContent></Card>
    </div>
  );
}
