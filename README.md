# KosBersih

KosBersih adalah platform pemesanan jasa kebersihan kamar kos berbasis web untuk mahasiswa dan penghuni kos di sekitar kampus.

**Tagline:** *Kos Bersih, Hidup Lebih Nyaman.*

## Fitur Utama

### 3 Role Pengguna
- **Pelanggan**: registrasi/login, dashboard, booking, pembayaran, tracking status, before-after, KosScore, ulasan, langganan, chat, profil.
- **Admin**: dashboard statistik/grafik, manajemen pelanggan/petugas/layanan/pesanan/pembayaran/langganan/ulasan/chat, laporan & ekspor CSV, pengaturan.
- **Petugas**: dashboard tugas hari ini, detail tugas, update status, checklist kebersihan, KosScore, upload foto before-after (URL demo), jadwal, chat, riwayat, profil.

### Alur Bisnis
Booking -> Pembayaran -> Konfirmasi admin -> Penugasan petugas -> Petugas menuju lokasi -> Dikerjakan -> Menunggu pemeriksaan -> Selesai -> Ulasan.

### Mode Demo
Jika Supabase belum dikonfigurasi, aplikasi berjalan dalam **mode demo**:
- Data disimpan di `localStorage` browser (persisten per browser).
- Seed data: layanan, add-on, paket langganan, pengguna, booking, pembayaran, ulasan, percakapan, notifikasi.
- Simulasi pembayaran (tanpa transaksi nyata).
- Indikator "Mode Demo Aktif" ditampilkan di aplikasi.

## Teknologi

- **Next.js 16** (App Router), **TypeScript**, **Tailwind CSS 4**
- **Lucide React** (ikon), **Recharts** (grafik), **date-fns**
- **Zustand** (state management + persist untuk demo)
- **Supabase JS/SSR** (siap integrasi untuk produksi)
- **Zod / React Hook Form** tersedia di dependency untuk validasi lanjutan

## Struktur Proyek

```text
src/
  app/
    (public)/         # Landing, layanan, harga, tentang, kontak
    (auth)/           # login, register
    (customer)/       # dashboard, booking, pesanan, pembayaran, langganan, chat, ulasan, profil
    (admin)/admin/    # dashboard admin & modul manajemen
    (employee)/petugas/ # dashboard petugas & modul tugas
  components/
    ui/               # Button, Input, Card, Badge, Toast
    layout/           # Navbar, Footer, AppShell
    shared/           # Providers, RoleGuard, DemoBanner, StatusBadge
  data/               # seed data demo
  lib/                # utils, format, constants
  store/              # Zustand app store
  types/              # TypeScript types
```

## Cara Instalasi & Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

### Script
- `npm run dev` - development server
- `npm run build` - production build
- `npm run start` - jalankan production build
- `npm run lint` - linting

## Akun Demo

| Role | Email | Password |
|---|---|---|
| Admin | `admin@kosbersih.test` | `demo123` |
| Petugas | `petugas@kosbersih.test` | `demo123` |
| Pelanggan | `pelanggan@kosbersih.test` | `demo123` |

## Konfigurasi Supabase (Produksi)

1. Buat project di Supabase.
2. Salin `.env.example` menjadi `.env.local`.
3. Isi:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=...
   NEXT_PUBLIC_SUPABASE_ANON_KEY=...
   SUPABASE_SERVICE_ROLE_KEY=...
   NEXT_PUBLIC_APP_URL=https://domain-anda.vercel.app
   NEXT_PUBLIC_DEMO_MODE=false
   ```
4. Buat tabel sesuai kebutuhan (profiles, services, bookings, payments, subscriptions, conversations, messages, reviews, notifications, cleaning_checklists/documentations).
5. Aktifkan RLS dan policy berbasis role.
6. Untuk upload foto, gunakan Supabase Storage bucket (jangan file lokal di Vercel).

> Catatan: Implementasi saat ini fokus pada prototipe fungsional dengan mode demo. Integrasi Supabase Auth/DB/Storage/Realtime dan payment gateway memerlukan konfigurasi kredensial dan penyesuaian policy/security di environment produksi.

## Deployment ke Vercel

1. Push repo ke GitHub.
2. Import project di Vercel.
3. Set environment variables dari `.env.example`.
4. Build command: `npm run build` (default).
5. Deploy.

## Catatan Keamanan & Produksi

- Jangan simpan secret di client. `SUPABASE_SERVICE_ROLE_KEY` hanya server-side.
- Validasi nominal/status pembayaran harus dari server/payment gateway webhook.
- Gunakan RLS Supabase untuk isolasi data per role/user.
- Ganti mekanisme demo password dengan Supabase Auth / hashing server-side sebelum produksi.
- Upload file harus divalidasi (tipe, ukuran) dan disimpan di storage eksternal.

## Fitur yang Memerlukan Konfigurasi Eksternal

- **Supabase Auth/DB/Storage/Realtime**: perlu URL, anon key, service role key, schema, RLS.
- **QRIS/Transfer Bank Gateway**: perlu provider (Midtrans/Xendit/dll), server webhook, verifikasi signature.
- **Notifikasi real-time/push**: perlu Supabase Realtime, FCM, atau provider lain.
- **Upload foto before-after produksi**: perlu Supabase Storage/S3 dan validasi server.
