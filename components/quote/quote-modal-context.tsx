"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { QuoteForm } from "@/components/quote/quote-form";

interface QuoteModalContextValue {
  open: (prefillService?: string) => void;
  close: () => void;
}

const QuoteModalContext = createContext<QuoteModalContextValue | null>(null);

export function useQuoteModal() {
  const ctx = useContext(QuoteModalContext);
  if (!ctx) throw new Error("useQuoteModal must be used within QuoteModalProvider");
  return ctx;
}

export function QuoteModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefillService, setPrefillService] = useState<string | undefined>(undefined);

  const open = useCallback((service?: string) => {
    setPrefillService(service);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, close]);

  return (
    <QuoteModalContext.Provider value={{ open, close }}>
      {children}
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-primary-dark/60 px-4 py-8 backdrop-blur-sm animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label="Get a Quote"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="relative w-full max-w-2xl overflow-y-auto rounded-sm bg-white p-6 sm:p-10 max-h-[90vh] animate-fade-up">
            <button
              type="button"
              onClick={close}
              aria-label="Close quote form"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-primary-dark transition-colors hover:bg-light-sage/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
            >
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            <QuoteForm defaultService={prefillService} onSuccessClose={close} />
          </div>
        </div>
      )}
    </QuoteModalContext.Provider>
  );
}
