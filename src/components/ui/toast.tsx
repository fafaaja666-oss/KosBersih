"use client";
import { useCallback, useState } from "react";

export type ToastItem = { id: string; title: string; description?: string; variant?: "success" | "error" | "info" };
export function useToastState() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const push = useCallback((t: Omit<ToastItem, "id">) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((s) => [...s, { ...t, id }]);
    setTimeout(() => setToasts((s) => s.filter((x) => x.id !== id)), 3500);
  }, []);
  const dismiss = useCallback((id: string) => setToasts((s) => s.filter((x) => x.id !== id)), []);
  return { toasts, push, dismiss };
}

export function ToastViewport({ items, onDismiss }: { items: ToastItem[]; onDismiss: (id: string) => void }) {
  return (
    <div className="fixed right-4 top-4 z-[100] flex w-[min(360px,calc(100vw-2rem))] flex-col gap-2">
      {items.map((t) => (
        <div key={t.id} className={`rounded-xl border px-4 py-3 shadow-lg backdrop-blur bg-white ${t.variant === "error" ? "border-rose-200" : t.variant === "success" ? "border-emerald-200" : "border-slate-200"}`}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-slate-800">{t.title}</p>
              {t.description && <p className="mt-0.5 text-xs text-slate-500">{t.description}</p>}
            </div>
            <button onClick={() => onDismiss(t.id)} className="text-slate-400 hover:text-slate-700">×</button>
          </div>
        </div>
      ))}
    </div>
  );
}
