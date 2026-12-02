export const APP_NAME = "KosBersih";
export const TAGLINE = "Kos Bersih, Hidup Lebih Nyaman.";
export const DEMO_MODE = process.env.NEXT_PUBLIC_DEMO_MODE !== "false" && !process.env.NEXT_PUBLIC_SUPABASE_URL;

export const DEMO_ACCOUNTS = [
  { email: "admin@kosbersih.test", password: "demo123", role: "admin", name: "Admin KosBersih" },
  { email: "petugas@kosbersih.test", password: "demo123", role: "employee", name: "Budi Petugas" },
  { email: "pelanggan@kosbersih.test", password: "demo123", role: "customer", name: "Nadia Pelanggan" },
] as const;
