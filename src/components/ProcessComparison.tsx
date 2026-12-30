"use client";

import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { processExamples } from "@/lib/site";
import { useBooking } from "./BookingContext";
import { Reveal } from "./MotionPrimitives";

export function ProcessComparison() {
  const { openBooking } = useBooking();

  return (
    <section
      id="voorbeelden"
      className="section-band bg-surface-sage py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono-label text-[12px] font-medium uppercase tracking-[0.14em] text-accent">
              Voorbeelden uit de praktijk
            </p>
            <h2 className="mt-3 text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[2.6rem]">
              Drie plekken waar handwerk onnodig tijd kost.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-muted">
              Links ziet u hoe een proces nu vaak loopt, rechts hoe het eruitziet wanneer
              AI het voorwerk doet en systemen zijn gekoppeld. Uw medewerker blijft altijd
              aan het stuur.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 space-y-5">
          {processExamples.map((example, idx) => (
            <Reveal key={example.id} delay={idx * 0.06}>
              <article className="rounded-[24px] border border-border/80 bg-white p-5 sm:p-7">
                {/* Row header */}
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                  <div className="flex items-center gap-3.5">
                    <span className="font-mono-label inline-flex h-8 w-8 items-center justify-center rounded-full bg-surface-sage text-[12px] font-medium text-accent">
                      {example.number}
                    </span>
                    <div>
                      <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-ink">
                        {example.title}
                      </h3>
                      <p className="text-[13px] text-subtle">{example.category}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-stone px-3.5 py-1.5 text-[12.5px] font-medium text-ink-soft">
                    <Clock className="h-3.5 w-3.5 text-accent" strokeWidth={1.8} />
                    {example.timeNote}
                  </span>
                </div>

                {/* Before / Arrow / After */}
                <div className="grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr]">
                  {/* Before */}
                  <div className="rounded-[18px] border border-dashed border-[#d7cfc2] bg-[#faf8f4] p-5">
                    <p className="font-mono-label text-[11px] font-medium uppercase tracking-[0.1em] text-[#7a6850]">
                      {example.beforeTitle}
                    </p>
                    <ul className="mt-3.5 space-y-2.5">
                      {example.beforePoints.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-ink-soft"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b7a58c]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Connector arrow */}
                  <div className="flex items-center justify-center py-1 lg:px-1">
                    <div className="flex h-9 w-9 rotate-90 items-center justify-center rounded-full border border-border bg-white text-accent lg:rotate-0">
                      <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
                    </div>
                  </div>

                  {/* After */}
                  <div className="flex flex-col justify-between rounded-[18px] border border-[#b9dad4] bg-[#f4faf8] p-5">
                    <div>
                      <p className="font-mono-label text-[11px] font-medium uppercase tracking-[0.1em] text-accent">
                        {example.afterTitle}
                      </p>
                      <ul className="mt-3.5 space-y-2.5">
                        {example.afterPoints.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-ink"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                              strokeWidth={1.9}
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="mt-4 border-t border-[#d2e7e3] pt-3 text-[13px] font-medium text-accent-dark">
                      Controlepunt: {example.controlNote}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Bottom prompt strip */}
        <Reveal delay={0.12}>
          <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-[22px] border border-border bg-white p-6 sm:flex-row sm:items-center sm:px-8">
            <div>
              <p className="font-display text-[19px] font-semibold tracking-[-0.02em] text-ink">
                Herkenbaar binnen uw organisatie?
              </p>
              <p className="mt-1 text-[14.5px] text-muted">
                Illustratieve voorbeelden. Waar AI bij uw bedrijf het meeste oplevert,
                bepalen we samen in een kort gesprek.
              </p>
            </div>
            <button
              id="comparison-cta-booking"
              type="button"
              onClick={openBooking}
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-5 py-3 text-[14px] font-medium text-white transition-colors hover:bg-accent"
            >
              Bespreek uw proces
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.8}
              />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
