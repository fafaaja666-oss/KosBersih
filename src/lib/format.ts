export function formatCurrency(amount: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(amount);
}
export function formatDate(date: string | Date) {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric" }).format(d);
}
export function formatDateTime(date: string | Date) {
  const d = typeof date === "string" ? new Date(date) : date;
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(d);
}
export const bookingStatusMap: Record<string, { label: string; color: string }> = {
  menunggu_pembayaran: { label: "Menunggu Pembayaran", color: "bg-amber-100 text-amber-700" },
  menunggu_konfirmasi: { label: "Menunggu Konfirmasi", color: "bg-orange-100 text-orange-700" },
  dikonfirmasi: { label: "Dikonfirmasi", color: "bg-blue-100 text-blue-700" },
  petugas_ditugaskan: { label: "Petugas Ditugaskan", color: "bg-indigo-100 text-indigo-700" },
  petugas_menuju_lokasi: { label: "Petugas Menuju Lokasi", color: "bg-cyan-100 text-cyan-700" },
  sedang_dikerjakan: { label: "Sedang Dikerjakan", color: "bg-violet-100 text-violet-700" },
  menunggu_pemeriksaan: { label: "Menunggu Pemeriksaan", color: "bg-fuchsia-100 text-fuchsia-700" },
  selesai: { label: "Selesai", color: "bg-emerald-100 text-emerald-700" },
  dibatalkan: { label: "Dibatalkan", color: "bg-rose-100 text-rose-700" },
};
export const paymentStatusMap: Record<string, { label: string; color: string }> = {
  pending: { label: "Belum Dibayar", color: "bg-amber-100 text-amber-700" },
  waiting_verification: { label: "Menunggu Verifikasi", color: "bg-orange-100 text-orange-700" },
  paid: { label: "Lunas", color: "bg-emerald-100 text-emerald-700" },
  failed: { label: "Gagal", color: "bg-rose-100 text-rose-700" },
  refunded: { label: "Dikembalikan", color: "bg-slate-100 text-slate-700" },
};
