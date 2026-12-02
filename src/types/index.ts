export type Role = "customer" | "admin" | "employee";

export type BookingStatus =
  | "menunggu_pembayaran"
  | "menunggu_konfirmasi"
  | "dikonfirmasi"
  | "petugas_ditugaskan"
  | "petugas_menuju_lokasi"
  | "sedang_dikerjakan"
  | "menunggu_pemeriksaan"
  | "selesai"
  | "dibatalkan";

export type PaymentStatus = "pending" | "paid" | "failed" | "refunded" | "waiting_verification";
export type PaymentMethod = "qris" | "transfer_bank" | "demo";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: Role;
  avatar?: string;
  address?: string;
  roomNumber?: string;
  status: "active" | "inactive";
  createdAt: string;
}

export interface Service {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  priceLabel: string;
  durationMinutes: number;
  features: string[];
  active: boolean;
  category: "basic" | "deep" | "additional";
}

export interface AddOn {
  id: string;
  name: string;
  price: number;
}

export interface Booking {
  id: string;
  code: string;
  customerId: string;
  employeeId?: string;
  serviceId: string;
  addOnIds: string[];
  date: string;
  time: string;
  address: string;
  roomNumber: string;
  notes?: string;
  subtotal: number;
  addOnTotal: number;
  total: number;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  paymentMethod?: PaymentMethod;
  createdAt: string;
  updatedAt: string;
  checklist?: ChecklistItem[];
  kosScore?: number;
  beforePhotos: string[];
  afterPhotos: string[];
  rejectionReason?: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  checked: boolean;
  score: number; // 0-100
}

export interface Payment {
  id: string;
  bookingId: string;
  customerId: string;
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  proofUrl?: string;
  createdAt: string;
  paidAt?: string;
}

export interface Review {
  id: string;
  bookingId: string;
  customerId: string;
  employeeId?: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Conversation {
  id: string;
  bookingId?: string;
  participantIds: string[];
  type: "customer_admin" | "customer_employee" | "admin_employee";
  lastMessage?: string;
  lastMessageAt?: string;
  unreadBy: string[];
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  imageUrl?: string;
  createdAt: string;
  readBy: string[];
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  link?: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  visitsPerMonth: number;
  price: number;
  description: string;
  benefits: string[];
  active: boolean;
}

export interface Subscription {
  id: string;
  customerId: string;
  planId: string;
  status: "active" | "expired" | "cancelled";
  startDate: string;
  endDate: string;
  remainingVisits: number;
}
