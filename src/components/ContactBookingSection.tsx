"use client";

import { ArrowRight, Calendar, Clock, ExternalLink, Mail, Video } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { useBooking } from "./BookingContext";
import { Reveal } from "./MotionPrimitives";

export function ContactBookingSection() {
  const { openBooking } = useBooking();
  const bookingUrl = siteConfig.googleBookingUrl.trim();
  const directUrl = siteConfig.googleBookingDirectUrl.trim() || bookingUrl;

  return (
    <section
      id="contact"
      className="section-band mt-6 bg-ink py-16 text-white md:mt-8 md:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: personal invitation */}
          <Reveal className="lg:col-span-5">
            <p className="font-mono-label text-[12px] font-medium uppercase tracking-[0.14em] text-[#7ed1c7]">
              Plan een kennismaking
            </p>
            <h2 className="mt-4 text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-[2.7rem]">
              Welk proces kost u nu elke week te veel tijd?
            </h2>
            <p className="mt-5 text-[16px] leading-[1.65] text-white/70">
              Kies direct een moment in onze Google Agenda voor een vrijblijvende
              kennismaking van 30 minuten. We kijken samen naar uw huidige werkwijze en
              denken eerlijk mee over de slimste eerste stap.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                id="contact-cta-booking"
                type="button"
                onClick={openBooking}
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[15px] font-medium text-ink transition-colors hover:bg-[#d7ebe7]"
              >
                <Calendar className="h-4 w-4" strokeWidth={1.8} />
                Kies een datum
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  strokeWidth={1.8}
                />
              </button>

              {directUrl && (
                <a
                  href={directUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-5 py-3.5 text-[14px] font-medium text-white/90 transition-colors hover:border-white/40 hover:bg-white/10"
                >
                  Open agenda
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.8} />
                </a>
              )}
            </div>

            <div className="mt-10 border-t border-white/12 pt-6">
              <p className="text-[13px] text-white/50">Liever eerst kort mailen?</p>
              <a
                id="contact-email-link"
                href={`mailto:${siteConfig.email}?subject=Vraag%20over%20AI-processen`}
                className="mt-1.5 inline-flex items-center gap-2 text-[15px] font-medium text-white transition-colors hover:text-[#7ed1c7]"
              >
                <Mail className="h-4 w-4 text-[#7ed1c7]" strokeWidth={1.8} />
                {siteConfig.email}
              </a>
            </div>
          </Reveal>

          {/* Right column: crisp light Google Calendar booking card */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="overflow-hidden rounded-[24px] bg-white text-ink shadow-[0_30px_70px_-30px_rgba(0,0,0,0.45)]">
              <div className="flex items-center justify-between gap-3 border-b border-border px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Calendar className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                  <div>
                    <p className="text-[14px] font-semibold text-ink">
                      AI-processcan · Chain Solutions
                    </p>
                    <p className="text-[12px] text-subtle">
                      Direct via Google Agenda
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-surface-stone px-3 py-1 text-[12px] font-medium text-ink-soft">
                  <Clock className="h-3.5 w-3.5 text-accent" strokeWidth={1.8} />
                  30 min
                </span>
              </div>

              {bookingUrl ? (
                <iframe
                  src={bookingUrl}
                  title="Plan direct een afspraak met Chain Solutions via Google Agenda"
                  className="h-[520px] w-full border-0 bg-white"
                  loading="lazy"
                />
              ) : (
                <div className="p-6 sm:p-8">
                  <div className="grid gap-6 sm:grid-cols-[1.1fr_1fr]">
                    <div>
                      <p className="font-mono-label text-[11px] font-medium uppercase tracking-[0.12em] text-accent">
                        Wat we bespreken
                      </p>
                      <ul className="mt-4 space-y-3 text-[14.5px] leading-relaxed text-ink-soft">
                        <li className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          Eén of twee processen waar nu veel handwerk in gaat zitten.
                        </li>
                        <li className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          Waar AI direct kan helpen — en waar een simpelere oplossing beter past.
                        </li>
                        <li className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          Een helder beeld van de mogelijke vervolgstap en doorlooptijd.
                        </li>
                      </ul>

                      <div className="mt-6 flex flex-wrap gap-3 text-[13px] text-muted">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-stone px-3 py-1.5">
                          <Video className="h-3.5 w-3.5 text-accent" strokeWidth={1.8} />
                          Google Meet link volgt automatisch
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col justify-between rounded-[18px] border border-border bg-surface-stone/70 p-5">
                      <div>
                        <p className="text-[13px] font-semibold text-ink">
                          Agenda-koppeling klaarzetten
                        </p>
                        <p className="mt-2 text-[13px] leading-relaxed text-muted">
                          Plak uw Google Agenda boekings-URL in{" "}
                          <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11.5px] text-ink">
                            src/lib/site.ts
                          </code>{" "}
                          om hier direct de live tijdslots van uw agenda te tonen.
                        </p>
                      </div>

                      <div className="mt-5 space-y-2">
                        <button
                          type="button"
                          onClick={openBooking}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:bg-accent"
                        >
                          Bekijk instructie
                          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
