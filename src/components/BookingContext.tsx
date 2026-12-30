"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Calendar, Clock, ExternalLink, Mail, Video, X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { siteConfig } from "@/lib/site";
import { EASE_CALM } from "./MotionPrimitives";

interface BookingContextValue {
  isOpen: boolean;
  openBooking: () => void;
  closeBooking: () => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return ctx;
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openBooking = useCallback(() => setIsOpen(true), []);
  const closeBooking = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeBooking();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeBooking]);

  const bookingUrl = siteConfig.googleBookingUrl.trim();
  const directUrl = siteConfig.googleBookingDirectUrl.trim() || bookingUrl;

  return (
    <BookingContext.Provider value={{ isOpen, openBooking, closeBooking }}>
      {children}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="booking-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeBooking}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-[2px]"
          >
            <motion.div
              id="booking-modal-panel"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.28, ease: EASE_CALM }}
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-[24px] border border-border bg-white shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-4 border-b border-border px-6 py-5 sm:px-7">
                <div>
                  <p className="font-mono-label text-[11px] font-medium uppercase tracking-[0.12em] text-accent">
                    Google Agenda
                  </p>
                  <h2
                    id="booking-modal-title"
                    className="mt-1 text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl"
                  >
                    Plan een vrijblijvende kennismaking
                  </h2>
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-accent" strokeWidth={1.8} />
                      30 minuten
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Video className="h-3.5 w-3.5 text-accent" strokeWidth={1.8} />
                      Online via Google Meet
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {directUrl && (
                    <a
                      href={directUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden items-center gap-1.5 rounded-full border border-border px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-ink/30 hover:bg-surface-stone sm:inline-flex"
                    >
                      Open in nieuw tabblad
                      <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.7} />
                    </a>
                  )}
                  <button
                    id="booking-modal-close"
                    type="button"
                    onClick={closeBooking}
                    aria-label="Sluit afsprakenvenster"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-ink transition-colors hover:bg-surface-stone"
                  >
                    <X className="h-4 w-4" strokeWidth={1.8} />
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto bg-surface-stone/60">
                {bookingUrl ? (
                  <iframe
                    src={bookingUrl}
                    title="Google Agenda afspraakplanning Chain Solutions"
                    className="h-[600px] w-full border-0 bg-white"
                    loading="lazy"
                  />
                ) : (
                  <div className="p-6 sm:p-10">
                    <div className="rounded-[20px] border border-border bg-white p-6 sm:p-8">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                        <Calendar className="h-5 w-5" strokeWidth={1.7} />
                      </div>
                      <h3 className="mt-5 text-lg font-semibold tracking-[-0.02em] text-ink">
                        Koppel uw Google Agenda-boekingspagina
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                        Zodra u de link van uw Google Agenda-afspraakplanning invult in{" "}
                        <code className="rounded bg-surface-stone px-1.5 py-0.5 font-mono text-xs text-ink">
                          src/lib/site.ts
                        </code>{" "}
                        (bij <code className="font-mono text-xs text-ink">googleBookingUrl</code>),
                        verschijnt uw live kalender direct op deze plek én in de contactsectie.
                      </p>

                      <div className="mt-6 grid gap-3 sm:grid-cols-3">
                        {[
                          {
                            step: "Stap 1",
                            text: "Open Google Agenda en kies uw afspraakplanning.",
                          },
                          {
                            step: "Stap 2",
                            text: "Klik op Delen → Website insluiten.",
                          },
                          {
                            step: "Stap 3",
                            text: "Kopieer de URL achter src= en plak deze in site.ts.",
                          },
                        ].map((item) => (
                          <div
                            key={item.step}
                            className="rounded-xl border border-border bg-surface-stone/70 p-4"
                          >
                            <p className="font-mono-label text-[11px] font-medium uppercase tracking-[0.08em] text-accent">
                              {item.step}
                            </p>
                            <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
                              {item.text}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        <a
                          href={`mailto:${siteConfig.email}?subject=Kennismaking%20AI-processen%20Chain%20Solutions`}
                          className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-ink-soft"
                        >
                          <Mail className="h-4 w-4" strokeWidth={1.7} />
                          Stuur een e-mail
                        </a>
                        <button
                          type="button"
                          onClick={closeBooking}
                          className="inline-flex items-center rounded-full border border-border bg-white px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface-stone"
                        >
                          Sluiten
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </BookingContext.Provider>
  );
}
