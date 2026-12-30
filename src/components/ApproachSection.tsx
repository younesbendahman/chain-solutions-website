"use client";

import { ArrowRight } from "lucide-react";
import { approachSteps } from "@/lib/site";
import { useBooking } from "./BookingContext";
import { Reveal } from "./MotionPrimitives";

export function ApproachSection() {
  const { openBooking } = useBooking();

  return (
    <section id="aanpak" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left sticky intro */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="font-mono-label text-[12px] font-medium uppercase tracking-[0.14em] text-accent">
                  Onze aanpak
                </p>
                <h2 className="mt-3 text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[2.6rem]">
                  Klein beginnen. Beheerst opschalen.
                </h2>
                <p className="mt-4 text-[16px] leading-[1.65] text-muted">
                  Geen dikke adviesrapporten zonder vervolg en geen risicovolle
                  omslag in één keer. We werken in overzichtelijke stappen met een
                  duidelijk meetpunt na elke fase.
                </p>

                <button
                  id="approach-cta-booking"
                  type="button"
                  onClick={openBooking}
                  className="group mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[14.5px] font-medium text-white transition-colors hover:bg-accent"
                >
                  Start met stap 1
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.8}
                  />
                </button>
              </Reveal>
            </div>
          </div>

          {/* Right vertical timeline */}
          <div className="lg:col-span-7">
            <ol className="divide-y divide-border border-t border-border">
              {approachSteps.map((step, idx) => (
                <Reveal key={step.number} delay={idx * 0.05}>
                  <li className="grid gap-3 py-7 sm:grid-cols-[88px_1fr] sm:gap-6">
                    <div className="flex items-center gap-3 sm:flex-col sm:items-start sm:gap-1">
                      <span className="font-mono-label text-[13px] font-medium text-accent">
                        {step.number}
                      </span>
                      <span className="rounded-full bg-surface-stone px-2.5 py-0.5 text-[12px] font-medium text-muted">
                        {step.duration}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-[20px] font-semibold tracking-[-0.02em] text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-[1.65] text-muted">
                        {step.description}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
