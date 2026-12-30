"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Link2 } from "lucide-react";
import { useState } from "react";
import { chainSteps } from "@/lib/site";
import { EASE_CALM, Reveal } from "./MotionPrimitives";

export function ProcessFlowBanner() {
  const [activeId, setActiveId] = useState(chainSteps[1].id);
  const activeStep = chainSteps.find((s) => s.id === activeId) ?? chainSteps[0];

  return (
    <section className="section-band bg-surface-stone py-16 md:py-24">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono-label text-[12px] font-medium uppercase tracking-[0.14em] text-accent">
                Hoe elke schakel samenwerkt
              </p>
              <h2 className="mt-3 text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[2.45rem]">
                AI ondersteunt het proces. Vaste regels en mensen bewaken de kwaliteit.
              </h2>
            </div>
            <p className="text-[13.5px] text-subtle">
              Klik op een schakel voor meer uitleg
            </p>
          </div>
        </Reveal>

        {/* Interactive horizontal chain */}
        <Reveal delay={0.08}>
          <div className="mt-10 grid gap-3 md:grid-cols-4">
            {chainSteps.map((step, index) => {
              const isActive = step.id === activeId;
              return (
                <button
                  key={step.id}
                  id={`chain-step-${step.id}`}
                  type="button"
                  onClick={() => setActiveId(step.id)}
                  className={`group relative rounded-[20px] border p-5 text-left transition-all duration-200 ${
                    isActive
                      ? "border-accent bg-white shadow-[0_14px_34px_-22px_rgba(13,107,98,0.45)]"
                      : "border-border bg-white/60 hover:border-border-strong hover:bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono-label text-[11px] font-medium ${
                        isActive ? "text-accent" : "text-subtle"
                      }`}
                    >
                      {step.step}
                    </span>
                    {index < chainSteps.length - 1 && (
                      <Link2
                        className={`hidden h-3.5 w-3.5 transition-colors md:block ${
                          isActive ? "text-accent" : "text-border-strong"
                        }`}
                        strokeWidth={1.8}
                      />
                    )}
                  </div>

                  <p className="mt-3 font-display text-[17px] font-semibold tracking-[-0.02em] text-ink">
                    {step.title}
                  </p>
                  <p className="mt-1 text-[13.5px] text-muted">{step.subtitle}</p>

                  {/* Active bottom bar */}
                  <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-border/60">
                    {isActive && (
                      <motion.div
                        layoutId="chain-active-bar"
                        transition={{ duration: 0.3, ease: EASE_CALM }}
                        className="h-full w-full bg-accent"
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Active step detail card */}
        <div className="mt-4 rounded-[22px] border border-border bg-white p-6 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EASE_CALM }}
              className="grid items-center gap-6 md:grid-cols-12"
            >
              <div className="md:col-span-7">
                <p className="font-mono-label text-[11px] font-medium uppercase tracking-[0.12em] text-accent">
                  Schakel {activeStep.step} — {activeStep.subtitle}
                </p>
                <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.02em] text-ink">
                  {activeStep.title}
                </h3>
                <p className="mt-2.5 text-[15.5px] leading-[1.65] text-muted">
                  {activeStep.detail}
                </p>
              </div>

              <div className="md:col-span-5">
                <ul className="space-y-2.5 rounded-[16px] bg-surface-sage/75 p-5">
                  {activeStep.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-[14.5px] font-medium text-ink"
                    >
                      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                        <Check className="h-3 w-3" strokeWidth={2.5} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
