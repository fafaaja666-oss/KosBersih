"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useAppStore, useCurrentUser } from "@/store/app-store";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea, Label, Select } from "@/components/ui/input";
import { Star } from "lucide-react";
import { useToast } from "@/components/shared/providers";
import { formatDate } from "@/lib/utils";

export default function UlasanPage() {
  const user = useCurrentUser();
  const sp = useSearchParams();
  const allBookings = useAppStore((s) => s.bookings);
  const bookings = useMemo(() => allBookings.filter((b) => b.customerId === user?.id && b.status === "selesai"), [allBookings, user?.id]);
  const allReviews = useAppStore((s) => s.reviews);
  const reviews = useMemo(() => allReviews.filter((r) => r.customerId === user?.id), [allReviews, user?.id]);
  const services = useAppStore((s) => s.services);
  const addReview = useAppStore((s) => s.addReview);
  const pushNotif = useAppStore((s) => s.pushNotification);
  const { push } = useToast();
  const [bookingId, setBookingId] = useState(sp.get("booking") || bookings[0]?.id || "");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const reviewedIds = new Set(reviews.map((r) => r.bookingId));
  const available = bookings.filter((b) => !reviewedIds.has(b.id));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !bookingId) return push({ title: "Pilih pesanan", variant: "error" });
    const b = bookings.find((x) => x.id === bookingId);
    addReview({ bookingId, customerId: user.id, employeeId: b?.employeeId, rating, comment });
    pushNotif({ userId: user.id, title: "Ulasan terkirim", message: "Terima kasih atas ulasan Anda.", link: "/ulasan" });
    push({ title: "Ulasan terkirim", variant: "success" });
    setComment(""); setRating(5); setBookingId(available.find(a=>a.id!==bookingId)?.id || "");
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div><h1 className="text-2xl font-bold text-slate-900">Rating & Ulasan</h1><p className="text-sm text-slate-500 mt-1">Berikan penilaian untuk membantu kualitas layanan KosBersih.</p></div>
      <Card><CardContent className="p-6">
        <form onSubmit={submit} className="space-y-4">
          <div><Label>Pesanan</Label><Select value={bookingId} onChange={e=>setBookingId(e.target.value)} required><option value="">Pilih pesanan selesai</option>{available.map(b=>{ const svc=services.find(s=>s.id===b.serviceId); return <option key={b.id} value={b.id}>{b.code} - {svc?.name} ({formatDate(b.date)})</option>; })}</Select></div>
          <div><Label>Rating</Label><div className="flex gap-1">{[1,2,3,4,5].map(i=><button type="button" key={i} onClick={()=>setRating(i)}><Star size={28} className={i<=rating?"fill-amber-400 text-amber-400":"text-slate-300"}/></button>)}</div></div>
          <div><Label>Ulasan</Label><Textarea required rows={4} value={comment} onChange={e=>setComment(e.target.value)} placeholder="Ceritakan pengalaman Anda..." /></div>
          <Button type="submit" disabled={available.length===0}>Kirim Ulasan</Button>
          {available.length===0 && <p className="text-xs text-slate-500">Tidak ada pesanan selesai yang belum diulas.</p>}
        </form>
      </CardContent></Card>
      <div className="space-y-3">
        <h2 className="font-semibold text-slate-800">Ulasan Anda</h2>
        {reviews.length===0 ? <p className="text-sm text-slate-500">Belum ada ulasan.</p> : reviews.map(r=>{ const b=bookings.find(x=>x.id===r.bookingId) || useAppStore.getState().bookings.find(x=>x.id===r.bookingId); const svc=services.find(s=>s.id===b?.serviceId); return (
          <Card key={r.id}><CardContent className="p-5"><div className="flex gap-1 mb-2">{[1,2,3,4,5].map(i=><Star key={i} size={14} className={i<=r.rating?"fill-amber-400 text-amber-400":"text-slate-200"}/>)}</div><p className="text-sm text-slate-700">{r.comment}</p><p className="text-xs text-slate-400 mt-2">{svc?.name} • {formatDate(r.createdAt)}</p></CardContent></Card>
        );})}
      </div>
    </div>
  );
}
