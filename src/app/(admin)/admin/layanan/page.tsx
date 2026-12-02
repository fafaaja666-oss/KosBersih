"use client";
import { useState } from "react";
import { Service } from "@/types";
import { useAppStore } from "@/store/app-store";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { formatCurrency } from "@/lib/utils";
import { useToast } from "@/components/shared/providers";

export default function AdminLayananPage() {
  const services = useAppStore((s) => s.services);
  const upsertService = useAppStore((s) => s.upsertService);

  const { push } = useToast();
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState<(Omit<Service, "features"> & { features: string }) | null>(null);
  const startEdit = (s: Service) => { setEditing(s.id); setDraft({ ...s, features: s.features.join("\n") }); };
  const save = () => {
    if (!draft) return;
    upsertService({ ...draft, price: Number(draft.price), features: String(draft.features).split("\n").map((x:string)=>x.trim()).filter(Boolean) });
    setEditing(null); setDraft(null); push({ title: "Layanan disimpan", variant: "success" });
  };
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold text-slate-900">Manajemen Layanan</h1><p className="text-sm text-slate-500 mt-1">Atur harga, deskripsi, dan ketersediaan layanan.</p></div>
      <div className="grid gap-4">
        {services.map((s) => (
          <Card key={s.id}><CardContent className="p-6">
            {editing===s.id && draft ? (
              <div className="grid gap-3 sm:grid-cols-2">
                <div><Label>Nama</Label><Input value={draft.name} onChange={e=>setDraft({...draft,name:e.target.value})}/></div>
                <div><Label>Harga (Rp)</Label><Input type="number" value={draft.price} onChange={e=>setDraft({...draft,price:Number(e.target.value)})}/></div>
                <div className="sm:col-span-2"><Label>Deskripsi</Label><Input value={draft.description} onChange={e=>setDraft({...draft,description:e.target.value})}/></div>
                <div className="sm:col-span-2"><Label>Fitur (satu per baris)</Label><Textarea rows={4} value={draft.features} onChange={e=>setDraft({...draft,features:e.target.value})}/></div>
                <div className="sm:col-span-2 flex gap-2"><Button onClick={save}>Simpan</Button><Button variant="outline" onClick={()=>{setEditing(null);setDraft(null);}}>Batal</Button></div>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div><div className="flex items-center gap-2"><h3 className="font-semibold text-slate-800">{s.name}</h3><span className={`text-xs px-2 py-0.5 rounded-full ${s.active?"bg-emerald-100 text-emerald-700":"bg-slate-100 text-slate-500"}`}>{s.active?"Aktif":"Nonaktif"}</span></div><p className="text-sm text-slate-500 mt-1">{s.description}</p><div className="text-primary font-semibold mt-2">{formatCurrency(s.price)}</div></div>
                <div className="flex gap-2"><Button size="sm" variant="outline" onClick={()=>startEdit(s)}>Edit</Button><Button size="sm" variant="outline" onClick={()=>{upsertService({...s,active:!s.active}); push({title:"Status layanan diperbarui",variant:"success"});}}>{s.active?"Nonaktifkan":"Aktifkan"}</Button></div>
              </div>
            )}
          </CardContent></Card>
        ))}
      </div>
    </div>
  );
}




