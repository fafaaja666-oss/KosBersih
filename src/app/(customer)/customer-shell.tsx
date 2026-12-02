"use client";
import { Home, CalendarPlus, ClipboardList, Crown, MessageSquare, Star, User } from "lucide-react";
import { RoleGuard } from "@/components/shared/role-guard";
import { AppShell } from "@/components/layout/app-shell";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: <Home size={18} /> },
  { href: "/booking", label: "Booking", icon: <CalendarPlus size={18} /> },
  { href: "/pesanan", label: "Pesanan Saya", icon: <ClipboardList size={18} /> },
  { href: "/langganan", label: "Langganan", icon: <Crown size={18} /> },
  { href: "/chat", label: "Chat", icon: <MessageSquare size={18} /> },
  { href: "/ulasan", label: "Ulasan", icon: <Star size={18} /> },
  { href: "/profil", label: "Profil", icon: <User size={18} /> },
];

export default function CustomerShell({ children }: { children: React.ReactNode }) {
  return <RoleGuard allow={["customer"]}><AppShell nav={nav} title="Dashboard Pelanggan">{children}</AppShell></RoleGuard>;
}
