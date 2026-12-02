"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { APP_NAME } from "@/lib/constants";
import { useCurrentUser } from "@/store/app-store";

const links = [
  { href: "/", label: "Beranda" },
  { href: "/layanan", label: "Layanan" },
  { href: "/harga", label: "Harga" },
  { href: "/tentang-kami", label: "Tentang Kami" },
  { href: "/kontak", label: "Kontak" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const user = useCurrentUser();
  const dash = user?.role === "admin" ? "/admin/dashboard" : user?.role === "employee" ? "/petugas/dashboard" : "/dashboard";
  return (
    <header className="sticky top-0 z-50 border-b bg-white/85 backdrop-blur">
      <div className="container-app flex h-18 items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-2">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary font-bold text-white">K</div>
          <div>
            <div className="font-bold leading-tight text-slate-800">{APP_NAME}</div>
            <div className="text-[11px] text-slate-500">Kos Bersih, Hidup Lebih Nyaman</div>
          </div>
        </Link>
        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => <Link key={l.href} href={l.href} className="text-sm font-medium text-slate-600 hover:text-primary">{l.label}</Link>)}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          {user ? <Link href={dash}><Button variant="outline">Dashboard</Button></Link> : <Link href="/login"><Button variant="ghost">Login</Button></Link>}
          <Link href="/booking"><Button>Booking Sekarang</Button></Link>
        </div>
        <button className="md:hidden rounded-lg p-2 hover:bg-slate-100" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="border-t bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((l) => <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-sm font-medium text-slate-700">{l.label}</Link>)}
            <div className="mt-2 flex gap-2">
              {user ? <Link href={dash} className="flex-1"><Button variant="outline" className="w-full">Dashboard</Button></Link> : <Link href="/login" className="flex-1"><Button variant="outline" className="w-full">Login</Button></Link>}
              <Link href="/booking" className="flex-1"><Button className="w-full">Booking</Button></Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
