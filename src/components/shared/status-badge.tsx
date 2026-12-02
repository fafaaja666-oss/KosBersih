import { Badge } from "@/components/ui/card";
import { bookingStatusMap, paymentStatusMap } from "@/lib/utils";

export function BookingStatusBadge({ status }: { status: string }) {
  const m = bookingStatusMap[status] || { label: status, color: "bg-slate-100 text-slate-700" };
  return <Badge className={m.color}>{m.label}</Badge>;
}
export function PaymentStatusBadge({ status }: { status: string }) {
  const m = paymentStatusMap[status] || { label: status, color: "bg-slate-100 text-slate-700" };
  return <Badge className={m.color}>{m.label}</Badge>;
}

