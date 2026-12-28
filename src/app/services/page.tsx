import type { Metadata } from 'next';
import Link from 'next/link';
import { getServicePackages } from '@/lib/data';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Services & Prices',
  description:
    'Transparent car & bike detailing prices in Pune: 9H Ceramic Coating, Self-Healing PPF, Rubbing & Teflon Coating, Interior Deep Cleaning, and Foam Wash.',
};

export default async function ServicesPage() {
  const services = await getServicePackages(true);

  return (
    <section className="mx-auto max-w-[1140px] px-6 py-16">
      <div className="mb-10 max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
          Services &amp; Rate Card
        </span>
        <h1 className="font-heading mt-2 text-3xl font-extrabold text-[var(--text)] md:text-4xl">
          Transparent Pricing for Every Vehicle
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
          No hidden charges. Prices below are updated live from our studio. Final quote may vary slightly
          based on vehicle condition after quick inspection.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {services.map((service) => (
          <article
            key={service.id}
            className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7"
          >
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="text-3xl">{service.icon}</span>
                <span className="rounded-full bg-[var(--accent)]/10 px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                  {service.category}
                </span>
              </div>
              <h2 className="font-heading text-xl font-bold text-[var(--text)]">{service.name}</h2>
              <p className="mt-2 text-sm text-[var(--text-muted)]">{service.description}</p>

              {service.features.length > 0 && (
                <ul className="mt-4 space-y-1.5 text-sm text-[var(--text)]">
                  {service.features.map((f, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="text-[#3ecf8e]">✓</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-6 border-t border-[var(--border)] pt-5">
              {service.prices.length > 0 && (
                <div className="mb-5 space-y-2">
                  {service.prices.map((p, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between rounded-lg bg-[var(--bg-alt)] px-4 py-2.5 text-sm"
                    >
                      <span className="font-medium text-[var(--text)]">{p.vehicleType}</span>
                      <span className="font-bold">
                        {p.originalPrice && (
                          <span className="mr-2 text-xs font-normal text-[var(--text-subtle)] line-through">
                            {p.originalPrice}
                          </span>
                        )}
                        <span className="text-[var(--accent)]">{p.price}</span>
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--accent-strong)]"
                >
                  Book This Service
                </Link>
                <a
                  href={`https://wa.me/918983825445?text=${encodeURIComponent(
                    `Hi, I want to enquire about ${service.name}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-[var(--border)] px-4 py-2 text-xs font-semibold text-[var(--text)] transition hover:border-[#25d366] hover:text-[#25d366]"
                >
                  💬 Ask on WhatsApp
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
