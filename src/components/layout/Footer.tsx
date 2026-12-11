import { ArrowUpRight } from "lucide-react";
import { AGENCY_CONFIG, NAV_ITEMS, SERVICES } from "@/data/agency";
import { BrandLogo } from "@/components/layout/Navbar";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-footer)]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="space-y-4 lg:col-span-4">
            <a href="#top" className="inline-block">
              <BrandLogo />
            </a>
            <p className="max-w-xs text-sm leading-relaxed text-[var(--fg-body)]">
              {AGENCY_CONFIG.tagline}. Custom web development, SaaS engineering,
              and cloud-native backend systems.
            </p>
            <div className="glass-pill inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs text-emerald-700 dark:text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
              <span>{AGENCY_CONFIG.contact.availability}</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-[var(--fg-body)] transition hover:text-[var(--fg-primary)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-sm text-[var(--fg-body)] transition hover:text-[var(--fg-primary)]"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
              Connect
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[var(--fg-body)]">
              <p>
                <a
                  href={`mailto:${AGENCY_CONFIG.contact.email}`}
                  className="text-[var(--fg-primary)] transition hover:text-[var(--accent-text)]"
                >
                  {AGENCY_CONFIG.contact.email}
                </a>
              </p>
              <p className="text-xs leading-relaxed text-[var(--fg-muted)]">
                {AGENCY_CONFIG.contact.location}
              </p>
              <ul className="flex flex-wrap gap-2 pt-2">
                {AGENCY_CONFIG.social.map((soc) => (
                  <li key={soc.label}>
                    <a
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-pill inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs text-[var(--fg-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--fg-primary)]"
                    >
                      <span>{soc.label}</span>
                      <ArrowUpRight className="h-3 w-3 text-[var(--fg-muted)]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--fg-muted)] sm:flex-row sm:items-center">
          <p>
            © 2026 {AGENCY_CONFIG.brandFullName}. Placeholder agency template
            data configured in src/data/agency.ts.
          </p>
          <p className="font-mono text-[11px] text-[var(--fg-muted)]">
            Next.js App Router · TypeScript · Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
