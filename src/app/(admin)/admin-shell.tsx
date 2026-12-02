"use client";
import { LayoutDashboard, Users, UserCog, Sparkles, ClipboardList, CreditCard, Crown, MessageSquare, Star, BarChart3, Settings } from "lucide-react";
import { RoleGuard } from "@/components/shared/role-guard";
import { AppShell } from "@/components/layout/app-shell";

const nav = [
  { href: "/admin/dashboard", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
  { href: "/admin/pelanggan", label: "Pelanggan", icon: <Users size={18} /> },
  { href: "/admin/petugas", label: "Petugas", icon: <UserCog size={18} /> },
  { href: "/admin/layanan", label: "Layanan", icon: <Sparkles size={18} /> },
  { href: "/admin/pesanan", label: "Pesanan", icon: <ClipboardList size={18} /> },
  { href: "/admin/pembayaran", label: "Pembayaran", icon: <CreditCard size={18} /> },
  { href: "/admin/langganan", label: "Langganan", icon: <Crown size={18} /> },
  { href: "/admin/chat", label: "Chat", icon: <MessageSquare size={18} /> },
  { href: "/admin/ulasan", label: "Ulasan", icon: <Star size={18} /> },
  { href: "/admin/laporan", label: "Laporan", icon: <BarChart3 size={18} /> },
  { href: "/admin/pengaturan", label: "Pengaturan", icon: <Settings size={18} /> },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  return <RoleGuard allow={["admin"]}><AppShell nav={nav} title="Admin KosBersih">{children}</AppShell></RoleGuard>;
}
