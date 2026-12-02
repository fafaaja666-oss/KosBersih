"use client";
import { useMemo, useState } from "react";
import { useAppStore } from "@/store/app-store";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { useToast } from "@/components/shared/providers";
import { v4 as uuid } from "uuid";

export default function AdminPetugasPage() {
  const allUsers = useAppStore((s) => s.users);
  const users = useMemo(() => allUsers.filter((u) => u.role === "employee"), [allUsers]);
  const bookings = useAppStore((s) => s.bookings);
  const upsertUser = useAppStore((s) => s.upsertUser);
  const { push } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    upsertUser({ id: uuid(), name: form.name, email: form.email, phone: form.phone, role: "employee", status: "active", createdAt: new Date().toISOString() });
    setForm({ name: "", email: "", phone: "" });
    push({ title: "Petugas ditambahkan", variant: "success" });
  };
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-slate-900">Manajemen Petugas</h1><p className="text-sm text-slate-500 mt-1">Kelola data petugas kebersihan.</p></div>
      <Card><CardContent className="p-6"><form onSubmit={add} className="grid sm:grid-cols-4 gap-3 items-end"><div><Label>Nama</Label><Input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/></div><div><Label>Email</Label><Input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required/></div><div><Label>Telepon</Label><Input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></div><Button type="submit">Tambah Petugas</Button></form></CardContent></Card>
      <Card><CardContent className="p-0 overflow-x-auto">
        <table className="w-full text-sm"><thead className="bg-slate-50 text-slate-500"><tr><th className="p-4 text-left">Nama</th><th className="p-4 text-left">Email</th><th className="p-4 text-left">Telepon</th><th className="p-4 text-left">Pekerjaan</th><th className="p-4 text-left">Status</th><th className="p-4 text-left">Aksi</th></tr></thead>
        <tbody className="divide-y">{users.map(u=>{ const jobs = bookings.filter(b=>b.employeeId===u.id).length; return (
          <tr key={u.id}><td className="p-4 font-medium">{u.name}</td><td className="p-4">{u.email}</td><td className="p-4">{u.phone||"-"}</td><td className="p-4">{jobs}</td><td className="p-4"><span className={`px-2 py-1 rounded-full text-xs ${u.status==="active"?"bg-emerald-100 text-emerald-700":"bg-slate-100 text-slate-600"}`}>{u.status==="active"?"Aktif":"Nonaktif"}</span></td><td className="p-4"><Button size="sm" variant="outline" onClick={()=>{upsertUser({...u,status:u.status==="active"?"inactive":"active"}); push({title:"Status petugas diperbarui",variant:"success"});}}>{u.status==="active"?"Nonaktifkan":"Aktifkan"}</Button></td></tr>
        );})}</tbody></table>
      </CardContent></Card>
    </div>
  );
}
