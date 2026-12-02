"use client";
import { useMemo } from "react";
import { useAppStore } from "@/store/app-store";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import { useToast } from "@/components/shared/providers";

export default function AdminPelangganPage() {
  const allUsers = useAppStore((s) => s.users);
  const users = useMemo(() => allUsers.filter((u) => u.role === "customer"), [allUsers]);
  const bookings = useAppStore((s) => s.bookings);
  const upsertUser = useAppStore((s) => s.upsertUser);
  const { push } = useToast();
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-slate-900">Manajemen Pelanggan</h1><p className="text-sm text-slate-500 mt-1">Lihat dan kelola akun pelanggan.</p></div>
      <Card><CardContent className="p-0 overflow-x-auto">
        <table className="w-full text-sm"><thead className="bg-slate-50 text-slate-500"><tr><th className="p-4 text-left">Nama</th><th className="p-4 text-left">Email</th><th className="p-4 text-left">Telepon</th><th className="p-4 text-left">Pesanan</th><th className="p-4 text-left">Status</th><th className="p-4 text-left">Aksi</th></tr></thead>
        <tbody className="divide-y">{users.map(u=>{ const count = bookings.filter(b=>b.customerId===u.id).length; return (
          <tr key={u.id}><td className="p-4 font-medium">{u.name}</td><td className="p-4">{u.email}</td><td className="p-4">{u.phone||"-"}</td><td className="p-4">{count}</td><td className="p-4"><span className={`px-2 py-1 rounded-full text-xs ${u.status==="active"?"bg-emerald-100 text-emerald-700":"bg-slate-100 text-slate-600"}`}>{u.status==="active"?"Aktif":"Nonaktif"}</span></td><td className="p-4"><Button size="sm" variant="outline" onClick={()=>{upsertUser({...u,status:u.status==="active"?"inactive":"active"}); push({title:"Status diperbarui",variant:"success"});}}>{u.status==="active"?"Nonaktifkan":"Aktifkan"}</Button></td></tr>
        );})}</tbody></table>
      </CardContent></Card>
    </div>
  );
}

