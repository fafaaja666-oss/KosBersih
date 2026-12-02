"use client";
import { createContext, useContext, useSyncExternalStore } from "react";
import { ToastViewport, useToastState } from "@/components/ui/toast";

const ToastCtx = createContext<ReturnType<typeof useToastState> | null>(null);
export function useToast() {
  const ctx = useContext(ToastCtx);
  if (!ctx) throw new Error("useToast must be used within Providers");
  return ctx;
}

const emptySubscribe = () => () => {};
export function Providers({ children }: { children: React.ReactNode }) {
  const toast = useToastState();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  return (
    <ToastCtx.Provider value={toast}>
      {mounted ? children : <div className="min-h-screen bg-background" />}
      <ToastViewport items={toast.toasts} onDismiss={toast.dismiss} />
    </ToastCtx.Provider>
  );
}
