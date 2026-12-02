"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { Bell, LogOut, Menu, X } from "lucide-react";
import { useAppStore, useCurrentUser } from "@/store/app-store";
import { Button } from "@/components/ui/button";

export function AppShell({ nav, children, title }: { nav: { href: string; label: string; icon: React.ReactNode }[]; children: React.ReactNode; title?: string }) {
  const pathname = usePathname();
  const user = useCurrentUser();
  const logout = useAppStore((s) => s.logout);
  const allNotifications = useAppStore((s) => s.notifications);
  const notifications = useMemo(() => allNotifications.filter((n) => n.userId === user?.id), [allNotifications, user?.id]);
  const unread = notifications.filter((n) => !n.read).length;
  const [open, setOpen] = useState(false);
  const router = useRouter();
  return (
    <div className="min-h-screen bg-[#f4f8f5]">
      <div className="md:hidden sticky top-0 z-40 flex items-center justify-between border-b bg-white/90 px-4 py-3 backdrop-blur">
        <button onClick={() => setOpen(true)} className="p-2 rounded-lg hover:bg-slate-100"><Menu size={20} /></button>
        <div className="font-semibold text-primary">KosBersih</div>
        <Link href={user?.role === "admin" ? "/admin/dashboard" : user?.role === "employee" ? "/petugas/dashboard" : "/dashboard"} className="relative p-2"><Bell size={20} />{unread>0 && <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-rose-500" />}</Link>
      </div>
      {open && <div className="fixed inset-0 z-50 bg-black/30 md:hidden" onClick={() => setOpen(false)} />}
      <aside className={cn("fixed inset-y-0 left-0 z-50 w-72 border-r bg-white px-4 py-5 transition-transform md:translate-x-0", open ? "translate-x-0" : "-translate-x-full")}>
        <div className="flex items-center justify-between px-2 mb-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-primary text-white grid place-items-center font-bold">K</div>
            <div><div className="font-bold text-slate-800 leading-tight">KosBersih</div><div className="text-[11px] text-slate-500">Kos Bersih, Hidup Lebih Nyaman</div></div>
          </Link>
          <button className="md:hidden p-1" onClick={() => setOpen(false)}><X size={18} /></button>
        </div>
        <nav className="space-y-1">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition", active ? "bg-primary text-white" : "text-slate-600 hover:bg-slate-100")}>{item.icon}{item.label}</Link>;
          })}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t bg-white">
          <div className="mb-3 px-2">
            <p className="text-sm font-medium text-slate-800 truncate">{user?.name}</p>
            <p className="text-xs text-slate-500 truncate">{user?.email}</p>
          </div>
          <Button variant="outline" className="w-full justify-start" onClick={() => { logout(); router.push("/login"); }}><LogOut size={16} /> Keluar</Button>
        </div>
      </aside>
      <main className="md:pl-72">
        <div className="sticky top-0 z-30 hidden md:flex items-center justify-between border-b bg-white/80 px-8 py-4 backdrop-blur">
          <div>
            <h1 className="text-xl font-semibold text-slate-800">{title}</h1>
            <p className="text-sm text-slate-500">Kelola aktivitas KosBersih Anda</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative rounded-xl border bg-white p-2.5 text-slate-600"><Bell size={18} />{unread>0 && <span className="absolute -right-1 -top-1 min-w-5 h-5 px-1 rounded-full bg-rose-500 text-white text-[10px] grid place-items-center">{unread}</span>}</div>
            <div className="h-10 w-10 rounded-full bg-primary/10 text-primary grid place-items-center font-semibold">{user?.name?.charAt(0)}</div>
          </div>
        </div>
        <div className="p-4 md:p-8">{children}</div>
      </main>
    </div>
  );
}
