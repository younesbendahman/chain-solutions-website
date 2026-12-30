"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { faqItems } from "@/lib/site";
import { EASE_CALM, Reveal } from "./MotionPrimitives";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="vragen" className="section-band mt-6 bg-surface-stone py-16 md:mt-8 md:py-24">
      <div className="mx-auto max-w-[1000px] px-5 md:px-10">
        <Reveal>
          <div className="text-center">
            <p className="font-mono-label text-[12px] font-medium uppercase tracking-[0.14em] text-accent">
              Veelgestelde vragen
            </p>
            <h2 className="mt-3 text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[2.45rem]">
              Heldere antwoorden vooraf.
            </h2>
          </div>
        </Reveal>

        <div className="mt-10 space-y-3">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <Reveal key={item.question} delay={idx * 0.04}>
                <div className="overflow-hidden rounded-[20px] border border-border bg-white transition-colors hover:border-border-strong">
                  <button
                    id={`faq-trigger-${idx}`}
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-[17px] font-semibold tracking-[-0.015em] text-ink">
                      {item.question}
                    </span>
                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-ink transition-transform duration-200 ${
                        isOpen ? "rotate-45 bg-surface-sage text-accent" : "bg-white"
                      }`}
                    >
                      <Plus className="h-4 w-4" strokeWidth={1.8} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: EASE_CALM }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-border/70 px-6 pb-6 pt-4 text-[15px] leading-[1.68] text-muted">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
