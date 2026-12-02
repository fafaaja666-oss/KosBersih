"use client";
import { LayoutDashboard, ClipboardList, CalendarDays, MessageSquare, History, User } from "lucide-react";
import { RoleGuard } from "@/components/shared/role-guard";
import { AppShell } from "@/components/layout/app-shell";

const nav = [
  { href: "/petugas/dashboard", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
  { href: "/petugas/tugas", label: "Tugas Saya", icon: <ClipboardList size={18} /> },
  { href: "/petugas/jadwal", label: "Jadwal", icon: <CalendarDays size={18} /> },
  { href: "/petugas/chat", label: "Chat", icon: <MessageSquare size={18} /> },
  { href: "/petugas/riwayat", label: "Riwayat", icon: <History size={18} /> },
  { href: "/petugas/profil", label: "Profil", icon: <User size={18} /> },
];

export default function EmployeeShell({ children }: { children: React.ReactNode }) {
  return <RoleGuard allow={["employee"]}><AppShell nav={nav} title="Dashboard Petugas">{children}</AppShell></RoleGuard>;
}
