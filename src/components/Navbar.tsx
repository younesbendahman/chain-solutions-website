"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/site";
import { useBooking } from "./BookingContext";
import { EASE_CALM } from "./MotionPrimitives";

export function Navbar() {
  const { openBooking } = useBooking();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? "border-b border-border/90 bg-white/95 backdrop-blur-md"
          : "border-b border-transparent bg-white/90"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1360px] items-center justify-between px-5 md:px-8">
        {/* Brand logo */}
        <a
          id="nav-logo"
          href="#top"
          aria-label="Chain Solutions home"
          className="flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4"
        >
          <Image
            src="/images/logo-full.png"
            alt="Chain Solutions"
            width={1541}
            height={366}
            priority
            className="h-7 w-auto md:h-[30px]"
          />
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Hoofdnavigatie" className="hidden items-center gap-8 md:flex">
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[14px] font-medium text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Primary CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            id="nav-cta-booking"
            type="button"
            onClick={openBooking}
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[14px] font-medium text-white transition-all hover:bg-accent"
          >
            Plan kennismaking
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={1.8}
            />
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          id="nav-mobile-toggle"
          type="button"
          aria-label={menuOpen ? "Menu sluiten" : "Menu openen"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-ink md:hidden"
        >
          {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: EASE_CALM }}
            className="overflow-hidden border-b border-border bg-white md:hidden"
          >
            <nav className="flex flex-col gap-1 px-5 pb-6 pt-2">
              {siteConfig.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-3 py-3 text-[15px] font-medium text-ink transition-colors hover:bg-surface-stone"
                >
                  {link.label}
                </a>
              ))}
              <button
                id="nav-mobile-cta"
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openBooking();
                }}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-[15px] font-medium text-white"
              >
                Plan kennismaking
                <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
