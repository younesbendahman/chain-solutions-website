import Image from "next/image";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-6 bg-ink text-white md:mt-8">
      <div className="mx-auto max-w-[1360px] px-5 pb-10 pt-14 md:px-8">
        <div className="grid gap-10 border-b border-white/12 pb-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <Image
              src="/images/logo-full-white.png"
              alt="Chain Solutions"
              width={1541}
              height={366}
              className="h-7 w-auto"
            />
            <p className="mt-4 max-w-sm text-[14.5px] leading-relaxed text-white/65">
              {siteConfig.description}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 md:col-start-7">
            <p className="font-mono-label text-[11px] font-medium uppercase tracking-[0.12em] text-white/45">
              Pagina
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/75 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className="text-white/75 transition-colors hover:text-white"
                >
                  Contact & agenda
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <p className="font-mono-label text-[11px] font-medium uppercase tracking-[0.12em] text-white/45">
              Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px] text-white/75">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>{siteConfig.location}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-7 text-[13px] text-white/45 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {siteConfig.name}. Alle rechten voorbehouden.</p>
          <p>{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
