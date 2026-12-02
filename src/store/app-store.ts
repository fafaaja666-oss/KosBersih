import { create } from "zustand";
import { persist } from "zustand/middleware";
import { v4 as uuid } from "uuid";
import { Booking, Conversation, Message, Notification, Payment, Review, Service, Subscription, SubscriptionPlan, User, BookingStatus, PaymentStatus } from "@/types";
import { seedBookings, seedConversations, seedMessages, seedNotifications, seedPayments, seedPlans, seedReviews, seedServices, seedSubscriptions, seedUsers, seedAddOns } from "@/data/seed";
import { AddOn } from "@/types";

export interface AppState {
  users: User[];
  services: Service[];
  addOns: AddOn[];
  plans: SubscriptionPlan[];
  bookings: Booking[];
  payments: Payment[];
  reviews: Review[];
  conversations: Conversation[];
  messages: Message[];
  notifications: Notification[];
  subscriptions: Subscription[];
  currentUserId: string | null;
  // auth
  login: (email: string, password: string) => { ok: boolean; error?: string };
  register: (data: { name: string; email: string; phone: string; password: string }) => { ok: boolean; error?: string };
  logout: () => void;
  updateProfile: (id: string, patch: Partial<User>) => void;
  // bookings
  createBooking: (b: Omit<Booking, "id" | "code" | "createdAt" | "updatedAt" | "status" | "paymentStatus" | "beforePhotos" | "afterPhotos"> & { status?: BookingStatus; paymentStatus?: PaymentStatus; beforePhotos?: string[]; afterPhotos?: string[] }) => Booking;
  updateBooking: (id: string, patch: Partial<Booking>) => void;
  assignEmployee: (bookingId: string, employeeId: string) => void;
  // payments
  createPayment: (p: Omit<Payment, "id" | "createdAt">) => Payment;
  updatePayment: (id: string, patch: Partial<Payment>) => void;
  // reviews
  addReview: (r: Omit<Review, "id" | "createdAt">) => void;
  // chat
  sendMessage: (conversationId: string, senderId: string, text: string, imageUrl?: string) => void;
  ensureConversation: (participantIds: string[], type: Conversation["type"], bookingId?: string) => string;
  markConversationRead: (conversationId: string, userId: string) => void;
  // notifications
  pushNotification: (n: Omit<Notification, "id" | "createdAt" | "read">) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: (userId: string) => void;
  // services/plans
  upsertService: (s: Service) => void;
  deleteService: (id: string) => void;
  upsertPlan: (p: SubscriptionPlan) => void;
  // employees
  upsertUser: (u: User) => void;
  // subscriptions
  subscribe: (customerId: string, planId: string) => void;
}

const DEMO_PASSWORDS: Record<string, string> = {
  "admin@kosbersih.test": "demo123",
  "petugas@kosbersih.test": "demo123",
  "sari@kosbersih.test": "demo123",
  "pelanggan@kosbersih.test": "demo123",
  "rizky@kosbersih.test": "demo123",
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      users: seedUsers,
      services: seedServices,
      addOns: seedAddOns,
      plans: seedPlans,
      bookings: seedBookings,
      payments: seedPayments,
      reviews: seedReviews,
      conversations: seedConversations,
      messages: seedMessages,
      notifications: seedNotifications,
      subscriptions: seedSubscriptions,
      currentUserId: null,

      login: (email, password) => {
        const user = get().users.find((u) => u.email.toLowerCase() === email.toLowerCase());
        if (!user) return { ok: false, error: "Email tidak ditemukan." };
        const expected = DEMO_PASSWORDS[user.email.toLowerCase()] || "demo123";
        if (password !== expected) return { ok: false, error: "Password salah." };
        if (user.status !== "active") return { ok: false, error: "Akun tidak aktif." };
        set({ currentUserId: user.id });
        return { ok: true };
      },
      register: ({ name, email, phone, password }) => {
        if (get().users.some((u) => u.email.toLowerCase() === email.toLowerCase())) return { ok: false, error: "Email sudah terdaftar." };
        const id = uuid();
        const user: User = { id, name, email, phone, role: "customer", status: "active", createdAt: new Date().toISOString() };
        DEMO_PASSWORDS[email.toLowerCase()] = password;
        set((s) => ({ users: [...s.users, user], currentUserId: id }));
        return { ok: true };
      },
      logout: () => set({ currentUserId: null }),
      updateProfile: (id, patch) => set((s) => ({ users: s.users.map((u) => (u.id === id ? { ...u, ...patch } : u)) })),

      createBooking: (b) => {
        const id = uuid();
        const count = get().bookings.length + 1;
        const booking: Booking = {
          ...b,
          id,
          code: `KB-${String(count).padStart(3, "0")}`,
          status: b.status ?? "menunggu_pembayaran",
          paymentStatus: b.paymentStatus ?? "pending",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          beforePhotos: b.beforePhotos ?? [],
          afterPhotos: b.afterPhotos ?? [],
        };
        set((s) => ({ bookings: [booking, ...s.bookings] }));
        return booking;
      },
      updateBooking: (id, patch) => set((s) => ({ bookings: s.bookings.map((b) => (b.id === id ? { ...b, ...patch, updatedAt: new Date().toISOString() } : b)) })),
      assignEmployee: (bookingId, employeeId) => set((s) => ({ bookings: s.bookings.map((b) => (b.id === bookingId ? { ...b, employeeId, status: "petugas_ditugaskan", updatedAt: new Date().toISOString() } : b)) })),

      createPayment: (p) => {
        const payment: Payment = { ...p, id: uuid(), createdAt: new Date().toISOString() };
        set((s) => ({ payments: [payment, ...s.payments] }));
        return payment;
      },
      updatePayment: (id, patch) => set((s) => ({ payments: s.payments.map((p) => (p.id === id ? { ...p, ...patch } : p)) })),

      addReview: (r) => set((s) => ({ reviews: [{ ...r, id: uuid(), createdAt: new Date().toISOString() }, ...s.reviews] })),

      sendMessage: (conversationId, senderId, text, imageUrl) => {
        const msg: Message = { id: uuid(), conversationId, senderId, text, imageUrl, createdAt: new Date().toISOString(), readBy: [senderId] };
        set((s) => ({
          messages: [...s.messages, msg],
          conversations: s.conversations.map((c) => c.id === conversationId ? { ...c, lastMessage: text || "Mengirim gambar", lastMessageAt: msg.createdAt, unreadBy: c.participantIds.filter((p) => p !== senderId) } : c),
        }));
      },
      ensureConversation: (participantIds, type, bookingId) => {
        const existing = get().conversations.find((c) => c.type === type && c.bookingId === bookingId && participantIds.every((p) => c.participantIds.includes(p)));
        if (existing) return existing.id;
        const id = uuid();
        const conv: Conversation = { id, participantIds, type, bookingId, unreadBy: [], lastMessageAt: new Date().toISOString() };
        set((s) => ({ conversations: [conv, ...s.conversations] }));
        return id;
      },
      markConversationRead: (conversationId, userId) => set((s) => ({
        conversations: s.conversations.map((c) => c.id === conversationId ? { ...c, unreadBy: c.unreadBy.filter((u) => u !== userId) } : c),
        messages: s.messages.map((m) => m.conversationId === conversationId && !m.readBy.includes(userId) ? { ...m, readBy: [...m.readBy, userId] } : m),
      })),

      pushNotification: (n) => set((s) => ({ notifications: [{ ...n, id: uuid(), createdAt: new Date().toISOString(), read: false }, ...s.notifications] })),
      markNotificationRead: (id) => set((s) => ({ notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)) })),
      markAllNotificationsRead: (userId) => set((s) => ({ notifications: s.notifications.map((n) => (n.userId === userId ? { ...n, read: true } : n)) })),

      upsertService: (svc) => set((s) => ({ services: s.services.some((x) => x.id === svc.id) ? s.services.map((x) => (x.id === svc.id ? svc : x)) : [...s.services, svc] })),
      deleteService: (id) => set((s) => ({ services: s.services.filter((x) => x.id !== id) })),
      upsertPlan: (p) => set((s) => ({ plans: s.plans.some((x) => x.id === p.id) ? s.plans.map((x) => (x.id === p.id ? p : x)) : [...s.plans, p] })),
      upsertUser: (u) => set((s) => ({ users: s.users.some((x) => x.id === u.id) ? s.users.map((x) => (x.id === u.id ? u : x)) : [...s.users, u] })),
      subscribe: (customerId, planId) => {
        const plan = get().plans.find((p) => p.id === planId);
        if (!plan) return;
        const start = new Date();
        const end = new Date(); end.setMonth(end.getMonth() + 1);
        const sub: Subscription = { id: uuid(), customerId, planId, status: "active", startDate: start.toISOString(), endDate: end.toISOString(), remainingVisits: plan.visitsPerMonth };
        set((s) => ({ subscriptions: [sub, ...s.subscriptions.filter((x) => x.customerId !== customerId)] }));
      },
    }),
    { name: "kosbersih-demo-v1" }
  )
);

export function useCurrentUser() {
  return useAppStore((s) => s.users.find((u) => u.id === s.currentUserId) ?? null);
}


