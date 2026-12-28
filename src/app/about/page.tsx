import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about The Detailing Studio (Aarohi Washing Centre) at Country Club Road, Pune — our team, detailing bays, and commitment to quality.',
};

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-[1140px] px-6 py-16">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div className="space-y-5">
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            About The Studio
          </span>
          <h1 className="font-heading text-3xl font-extrabold text-[var(--text)] md:text-4xl">
            Craftsmanship &amp; Care for Every Ride
          </h1>
          <p className="text-sm leading-relaxed text-[var(--text-muted)]">
            Located at <strong className="text-[var(--text)]">Aarohi Washing Centre, Country Club Road, Near More Mall Supermarket, Pune</strong>,
            The Detailing Studio specializes in studio-grade car &amp; bike detailing, 9H Ceramic Coating,
            Self-Healing PPF, Interior Steam Sanitization, and Foam Washing.
          </p>
          <p className="text-sm leading-relaxed text-[var(--text-muted)]">
            Whether it&apos;s a brand-new SUV needing paint protection or a daily commuter ready for a deep
            refresh, we inspect every vehicle upfront and give you honest, transparent pricing.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/services"
              className="rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-strong)]"
            >
              View Services &amp; Prices
            </Link>
            <Link
              href="/contact"
              className="rounded-lg border border-[var(--border)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
            >
              Visit or Contact Us
            </Link>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/carousel/shop-1.png"
            alt="The Detailing Studio — Aarohi Washing Centre, Pune"
            className="h-80 w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
