import { Service, AddOn, SubscriptionPlan, User, Booking, Payment, Review, Conversation, Message, Notification, Subscription } from "@/types";

export const seedServices: Service[] = [
  {
    id: "svc-basic",
    name: "Basic Cleaning",
    slug: "basic-cleaning",
    description: "Pembersihan rutin untuk menjaga kamar kos tetap rapi dan nyaman setiap hari.",
    price: 60000,
    priceLabel: "Rp60.000",
    durationMinutes: 60,
    features: ["Menyapu", "Mengepel", "Merapikan kamar", "Membersihkan permukaan perabot"],
    active: true,
    category: "basic",
  },
  {
    id: "svc-deep",
    name: "Deep Cleaning",
    slug: "deep-cleaning",
    description: "Pembersihan menyeluruh untuk area kamar dan sudut yang sering terlewat.",
    price: 100000,
    priceLabel: "Rp100.000",
    durationMinutes: 120,
    features: ["Pembersihan lebih menyeluruh pada area kamar", "Membersihkan perabot yang dapat dijangkau", "Pembersihan area yang lebih detail"],
    active: true,
    category: "deep",
  },
  {
    id: "svc-additional",
    name: "Additional Cleaning",
    slug: "additional-cleaning",
    description: "Tambahan pekerjaan tertentu sesuai kesepakatan dan kondisi kamar.",
    price: 15000,
    priceLabel: "Mulai Rp15.000",
    durationMinutes: 30,
    features: ["Cuci kamar mandi", "Bersihkan kulkas", "Cuci seprai/sprei", "Angkut sampah besar"],
    active: true,
    category: "additional",
  },
];

export const seedAddOns: AddOn[] = [
  { id: "ad-1", name: "Cuci kamar mandi", price: 15000 },
  { id: "ad-2", name: "Bersihkan dalam kulkas", price: 20000 },
  { id: "ad-3", name: "Ganti sprei & rapikan tempat tidur", price: 15000 },
  { id: "ad-4", name: "Angkut sampah besar", price: 10000 },
];

export const seedPlans: SubscriptionPlan[] = [
  { id: "plan-2", name: "Paket Hemat", visitsPerMonth: 2, price: 110000, description: "Cocok untuk perawatan rutin ringan.", benefits: ["2x Basic Cleaning / bulan", "Jadwal fleksibel", "Prioritas booking", "Pengingat otomatis"], active: true },
  { id: "plan-4", name: "Paket Nyaman", visitsPerMonth: 4, price: 210000, description: "Pilihan favorit penghuni kos aktif.", benefits: ["4x Basic Cleaning / bulan", "Harga lebih hemat", "Prioritas petugas", "Reschedule mudah"], active: true },
  { id: "plan-8", name: "Paket Premium", visitsPerMonth: 8, price: 400000, description: "Kamar selalu bersih sepanjang bulan.", benefits: ["8x Basic Cleaning / bulan", "Hemat maksimal", "Prioritas tertinggi", "Dukungan admin prioritas"], active: true },
];

const now = new Date();
const iso = (d: Date) => d.toISOString();
const daysAgo = (n: number) => { const d = new Date(now); d.setDate(d.getDate() - n); return iso(d); };
const daysFromNow = (n: number) => { const d = new Date(now); d.setDate(d.getDate() + n); return iso(d); };

export const seedUsers: User[] = [
  { id: "u-admin", name: "Admin KosBersih", email: "admin@kosbersih.test", phone: "081200000001", role: "admin", status: "active", createdAt: daysAgo(120), avatar: "" },
  { id: "u-emp-1", name: "Budi Petugas", email: "petugas@kosbersih.test", phone: "081200000002", role: "employee", status: "active", createdAt: daysAgo(90), address: "Jakarta Selatan" },
  { id: "u-emp-2", name: "Sari Petugas", email: "sari@kosbersih.test", phone: "081200000003", role: "employee", status: "active", createdAt: daysAgo(60), address: "Depok" },
  { id: "u-cust-1", name: "Nadia Pelanggan", email: "pelanggan@kosbersih.test", phone: "081200000004", role: "customer", status: "active", createdAt: daysAgo(45), address: "Kos Mawar, Jl. Kampus No. 12, Depok", roomNumber: "A-12" },
  { id: "u-cust-2", name: "Rizky Mahasiswa", email: "rizky@kosbersih.test", phone: "081200000005", role: "customer", status: "active", createdAt: daysAgo(30), address: "Kos Melati, Jl. Margonda No. 8", roomNumber: "B-03" },
];

export const seedBookings: Booking[] = [
  {
    id: "b-001", code: "KB-001", customerId: "u-cust-1", employeeId: "u-emp-1", serviceId: "svc-basic", addOnIds: ["ad-1"],
    date: daysFromNow(0).slice(0, 10), time: "09:00", address: "Kos Mawar, Jl. Kampus No. 12, Depok", roomNumber: "A-12",
    notes: "Tolong fokus di area bawah meja.", subtotal: 60000, addOnTotal: 15000, total: 75000,
    status: "sedang_dikerjakan", paymentStatus: "paid", paymentMethod: "qris", createdAt: daysAgo(1), updatedAt: iso(now),
    beforePhotos: ["https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80"],
    afterPhotos: [], checklist: [
      { id: "c1", label: "Kondisi lantai", checked: true, score: 85 },
      { id: "c2", label: "Kondisi meja", checked: true, score: 90 },
      { id: "c3", label: "Kondisi tempat tidur", checked: false, score: 70 },
      { id: "c4", label: "Kondisi permukaan perabot", checked: true, score: 88 },
      { id: "c5", label: "Kondisi kamar mandi", checked: false, score: 75 },
    ], kosScore: 82
  },
  {
    id: "b-002", code: "KB-002", customerId: "u-cust-1", employeeId: "u-emp-1", serviceId: "svc-deep", addOnIds: [],
    date: daysAgo(5).slice(0, 10), time: "13:00", address: "Kos Mawar, Jl. Kampus No. 12, Depok", roomNumber: "A-12",
    notes: "", subtotal: 100000, addOnTotal: 0, total: 100000,
    status: "selesai", paymentStatus: "paid", paymentMethod: "transfer_bank", createdAt: daysAgo(6), updatedAt: daysAgo(5),
    beforePhotos: ["https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=800&q=80"],
    afterPhotos: ["https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80"],
    checklist: [
      { id: "c1", label: "Kondisi lantai", checked: true, score: 95 },
      { id: "c2", label: "Kondisi meja", checked: true, score: 92 },
      { id: "c3", label: "Kondisi tempat tidur", checked: true, score: 94 },
      { id: "c4", label: "Kondisi permukaan perabot", checked: true, score: 96 },
      { id: "c5", label: "Kondisi kamar mandi", checked: true, score: 90 },
    ], kosScore: 93
  },
  {
    id: "b-003", code: "KB-003", customerId: "u-cust-2", serviceId: "svc-basic", addOnIds: [],
    date: daysFromNow(2).slice(0, 10), time: "10:00", address: "Kos Melati, Jl. Margonda No. 8", roomNumber: "B-03",
    notes: "Kunci diserahkan ke penjaga kos.", subtotal: 60000, addOnTotal: 0, total: 60000,
    status: "menunggu_konfirmasi", paymentStatus: "paid", paymentMethod: "qris", createdAt: daysAgo(0), updatedAt: daysAgo(0),
    beforePhotos: [], afterPhotos: []
  },
];

export const seedPayments: Payment[] = [
  { id: "p-001", bookingId: "b-001", customerId: "u-cust-1", amount: 75000, method: "qris", status: "paid", createdAt: daysAgo(1), paidAt: daysAgo(1) },
  { id: "p-002", bookingId: "b-002", customerId: "u-cust-1", amount: 100000, method: "transfer_bank", status: "paid", createdAt: daysAgo(6), paidAt: daysAgo(6), proofUrl: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80" },
  { id: "p-003", bookingId: "b-003", customerId: "u-cust-2", amount: 60000, method: "qris", status: "paid", createdAt: daysAgo(0), paidAt: daysAgo(0) },
];

export const seedReviews: Review[] = [
  { id: "r-001", bookingId: "b-002", customerId: "u-cust-1", employeeId: "u-emp-1", rating: 5, comment: "Petugas sangat teliti, kamar jadi bersih dan wangi. Recommended!", createdAt: daysAgo(4) },
  { id: "r-002", bookingId: "b-000", customerId: "u-cust-2", employeeId: "u-emp-2", rating: 4, comment: "Bersih dan cepat, cuma datang sedikit terlambat.", createdAt: daysAgo(10) },
];

export const seedConversations: Conversation[] = [
  { id: "conv-1", bookingId: "b-001", participantIds: ["u-cust-1", "u-admin"], type: "customer_admin", lastMessage: "Baik, petugas sedang dalam perjalanan.", lastMessageAt: iso(now), unreadBy: ["u-cust-1"] },
  { id: "conv-2", bookingId: "b-001", participantIds: ["u-cust-1", "u-emp-1"], type: "customer_employee", lastMessage: "Saya sudah sampai di depan kos ya kak.", lastMessageAt: daysAgo(0), unreadBy: [] },
];

export const seedMessages: Message[] = [
  { id: "m-1", conversationId: "conv-1", senderId: "u-cust-1", text: "Halo admin, apakah pesanan saya sudah bisa dikerjakan hari ini?", createdAt: daysAgo(1), readBy: ["u-cust-1", "u-admin"] },
  { id: "m-2", conversationId: "conv-1", senderId: "u-admin", text: "Halo Nadia, pesanan sudah dikonfirmasi dan petugas akan berangkat pukul 09.00.", createdAt: daysAgo(1), readBy: ["u-cust-1", "u-admin"] },
  { id: "m-3", conversationId: "conv-1", senderId: "u-admin", text: "Baik, petugas sedang dalam perjalanan.", createdAt: iso(now), readBy: ["u-admin"] },
  { id: "m-4", conversationId: "conv-2", senderId: "u-emp-1", text: "Saya sudah sampai di depan kos ya kak.", createdAt: daysAgo(0), readBy: ["u-cust-1", "u-emp-1"] },
];

export const seedNotifications: Notification[] = [
  { id: "n-1", userId: "u-cust-1", title: "Petugas menuju lokasi", message: "Budi Petugas sedang menuju Kos Mawar untuk pesanan KB-001.", read: false, createdAt: iso(now), link: "/pesanan/b-001" },
  { id: "n-2", userId: "u-cust-1", title: "Pembayaran dikonfirmasi", message: "Pembayaran untuk pesanan KB-001 telah dikonfirmasi.", read: true, createdAt: daysAgo(1), link: "/pesanan/b-001" },
  { id: "n-3", userId: "u-admin", title: "Pesanan baru", message: "Rizky Mahasiswa membuat pesanan KB-003.", read: false, createdAt: daysAgo(0), link: "/admin/pesanan" },
];

export const seedSubscriptions: Subscription[] = [
  { id: "sub-1", customerId: "u-cust-1", planId: "plan-4", status: "active", startDate: daysAgo(10), endDate: daysFromNow(20), remainingVisits: 3 },
];
