"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { CircleAlert, CircleCheck, Info } from "lucide-react";

type ToastTone = "success" | "error" | "info";
type ToastItem = { id: number; message: string; tone: ToastTone };

const ToastContext = createContext<(message: string, tone?: ToastTone) => void>(() => {});

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastItem | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const seq = useRef(0);

  const show = useCallback((message: string, tone: ToastTone = "success") => {
    seq.current += 1;
    setToast({ id: seq.current, message, tone });
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), tone === "error" ? 3600 : 2400);
  }, []);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4 lg:bottom-8"
      >
        {toast && (
          <div
            key={toast.id}
            className="animate-toast-in pointer-events-auto flex max-w-sm items-center gap-2 rounded-full bg-cocoa-900 px-5 py-3 text-sm font-semibold text-cream-50 shadow-lg shadow-cocoa-900/15"
          >
            {toast.tone === "error" ? (
              <CircleAlert aria-hidden className="size-4 shrink-0 text-amber-300" />
            ) : toast.tone === "info" ? (
              <Info aria-hidden className="size-4 shrink-0 text-sky-300" />
            ) : (
              <CircleCheck aria-hidden className="size-4 shrink-0 text-emerald-300" />
            )}
            <span>{toast.message}</span>
          </div>
        )}
      </div>
    </ToastContext.Provider>
  );
}
