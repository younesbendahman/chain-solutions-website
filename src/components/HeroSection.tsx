"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import Image from "next/image";
import { useBooking } from "./BookingContext";
import { EASE_CALM } from "./MotionPrimitives";

export function HeroSection() {
  const { openBooking } = useBooking();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white pb-16 pt-10 md:pb-24 md:pt-14"
    >
      {/* Very soft ambient tint behind right visual — calm and restrained */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[55%] rounded-full opacity-55 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 60% 40%, #e7f3f0 0%, #f5f4ef 45%, rgba(255,255,255,0) 75%)",
        }}
      />

      <div className="relative mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left column: clear Dutch value proposition */}
          <div className="lg:col-span-6 lg:pr-4">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_CALM }}
              className="font-mono-label text-[12px] font-medium uppercase tracking-[0.14em] text-accent"
            >
              AI voor bedrijfsprocessen
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EASE_CALM }}
              className="mt-5 text-[2.45rem] font-semibold leading-[1.06] tracking-[-0.035em] text-ink sm:text-[3.35rem] lg:text-[3.75rem]"
            >
              Minder handwerk.{" "}
              <span className="hero-underline">Slimmere processen</span> met AI.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: EASE_CALM }}
              className="mt-6 max-w-[540px] text-[16px] leading-[1.65] text-muted sm:text-[17.5px]"
            >
              Elke week gaat er waardevolle tijd verloren aan overtypen, losse mails en
              terugkerende controles. Chain Solutions onderzoekt uw huidige processen en
              bouwt praktische AI-oplossingen die dat werk voorbereiden of overnemen —
              zodat uw team de controle houdt en sneller vooruitkomt.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: EASE_CALM }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <button
                id="hero-cta-booking"
                type="button"
                onClick={openBooking}
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[15px] font-medium text-white transition-all hover:bg-accent"
              >
                <Calendar className="h-4 w-4 opacity-85" strokeWidth={1.8} />
                Plan een gratis AI-processcan
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.8}
                />
              </button>

              <a
                id="hero-cta-examples"
                href="#voorbeelden"
                className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-white px-6 py-3.5 text-[15px] font-medium text-ink transition-colors hover:border-ink/40 hover:bg-surface-stone"
              >
                Bekijk voorbeelden
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="mt-4 text-[13px] text-subtle"
            >
              30 minuten vrijblijvend via Google Agenda · Direct eerlijk advies zonder vakjargon
            </motion.p>
          </div>

          {/* Right column: editorial photography */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.12, ease: EASE_CALM }}
            className="lg:col-span-6"
          >
            <figure>
              <div className="relative overflow-hidden rounded-[28px] border border-border/80 bg-surface-stone shadow-[0_24px_60px_-34px_rgba(16,18,20,0.22)]">
                <Image
                  src="/images/hero-studio.jpg"
                  alt="Moderne, lichte werkstudio van Chain Solutions in Nederland"
                  width={1376}
                  height={768}
                  priority
                  className="aspect-[4/3] w-full object-cover object-center sm:aspect-[16/11]"
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-[12.5px] text-subtle">
                <span>Praktische AI-implementatie voor Nederlandse bedrijven</span>
                <span className="font-mono-label text-[11px] uppercase tracking-[0.08em] text-muted">
                  Analyse · Bouw · Adoptie
                </span>
              </figcaption>
            </figure>
          </motion.div>
        </div>

        {/* Calm proof strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.38, ease: EASE_CALM }}
          className="mt-14 grid gap-6 border-t border-border pt-8 sm:grid-cols-3 md:mt-20"
        >
          <div>
            <p className="font-display text-[17px] font-semibold tracking-[-0.02em] text-ink">
              Eerst het proces, dan de techniek
            </p>
            <p className="mt-1 text-[14px] leading-relaxed text-muted">
              Geen AI om de AI. We starten altijd bij het knelpunt dat u het meeste tijd kost.
            </p>
          </div>
          <div>
            <p className="font-display text-[17px] font-semibold tracking-[-0.02em] text-ink">
              Aansluitend op uw huidige tools
            </p>
            <p className="mt-1 text-[14px] leading-relaxed text-muted">
              We koppelen met bestaande e-mail, CRM, documenten en boekhoudpakketten.
            </p>
          </div>
          <div>
            <p className="font-display text-[17px] font-semibold tracking-[-0.02em] text-ink">
              Uw mensen houden de regie
            </p>
            <p className="mt-1 text-[14px] leading-relaxed text-muted">
              AI bereidt voor en signaleert uitzonderingen; uw team beoordeelt en beslist.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
