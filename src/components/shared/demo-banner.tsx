"use client";
import { DEMO_MODE } from "@/lib/constants";
export function DemoBanner() {
  if (!DEMO_MODE) return null;
  return <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-center text-xs text-amber-800">Mode Demo Aktif — data disimpan di browser (localStorage), bukan database produksi.</div>;
}
