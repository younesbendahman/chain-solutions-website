"use client";

import Image from "next/image";
import { applicationAreas, solutions } from "@/lib/site";
import { Reveal } from "./MotionPrimitives";

export function SolutionsSection() {
  return (
    <section id="oplossingen" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1360px] px-5 md:px-8">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <p className="font-mono-label text-[12px] font-medium uppercase tracking-[0.14em] text-accent">
              Wat we doen
            </p>
            <h2 className="mt-3 text-[2rem] font-semibold leading-[1.1] tracking-[-0.03em] text-ink sm:text-[2.6rem]">
              Vier expertises. Eén samenhangende keten.
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-[1.65] text-muted">
              Losse AI-tools lossen zelden een compleet proces op. Wij bekijken het geheel:
              van de manier waarop uw team werkt tot de koppeling met bestaande software.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="overflow-hidden rounded-[26px] border border-border/80 bg-surface-stone">
              <Image
                src="/images/chain-links.jpg"
                alt="In elkaar grijpende schakels als symbool voor verbonden bedrijfsprocessen"
                width={1280}
                height={960}
                className="aspect-[16/9] w-full object-cover object-center"
              />
            </div>
          </Reveal>
        </div>

        {/* 2x2 capability grid */}
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {solutions.map((item, idx) => (
            <Reveal key={item.number} delay={idx * 0.05}>
              <div className="group flex h-full flex-col justify-between rounded-[24px] border border-border bg-white p-7 transition-all duration-200 hover:border-border-strong hover:bg-surface-stone/45">
                <div>
                  <span className="font-mono-label text-[12px] font-medium text-accent">
                    {item.number}
                  </span>
                  <h3 className="mt-3 text-[22px] font-semibold tracking-[-0.02em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-muted">
                    {item.description}
                  </p>
                </div>

                <p className="mt-6 border-t border-border/80 pt-4 text-[13.5px] font-medium text-ink-soft">
                  Resultaat: <span className="font-normal text-muted">{item.deliverable}</span>
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Clean directory of typical application areas */}
        <Reveal delay={0.1}>
          <div className="mt-8 rounded-[22px] border border-border bg-surface-stone/55 p-6 sm:p-7">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="shrink-0">
                <p className="font-display text-[16px] font-semibold text-ink">
                  Veelgekozen toepassingen
                </p>
                <p className="mt-0.5 text-[13.5px] text-muted">
                  Direct toepasbaar binnen mkb en zakelijke dienstverlening
                </p>
              </div>

              <div className="flex flex-wrap gap-2 lg:justify-end">
                {applicationAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-border bg-white px-4 py-2 text-[13.5px] font-medium text-ink-soft"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
