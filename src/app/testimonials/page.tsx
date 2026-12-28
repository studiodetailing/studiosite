import type { Metadata } from 'next';
import Link from 'next/link';
import { getTestimonials } from '@/lib/data';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Customer Reviews & Testimonials',
  description:
    'Read verified reviews from car & bike owners in Pune who trusted The Detailing Studio for Ceramic Coating, PPF, and Detailing.',
};

export default async function TestimonialsPage() {
  const items = await getTestimonials();

  return (
    <section className="mx-auto max-w-[1140px] px-6 py-16">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
            Customer Reviews
          </span>
          <h1 className="font-heading mt-2 text-3xl font-extrabold text-[var(--text)] md:text-4xl">
            Trusted by Car &amp; Bike Lovers in Pune
          </h1>
        </div>
        <Link
          href="/contact"
          className="rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-strong)]"
        >
          Book Your Slot
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((t) => (
          <article key={t.id} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <div className="mb-3 text-base text-[var(--accent)]">
              {'★'.repeat(t.rating)}{'☆'.repeat(Math.max(0, 5 - t.rating))}
            </div>
            <p className="text-sm leading-relaxed text-[var(--text)]">&ldquo;{t.message}&rdquo;</p>
            <p className="mt-4 text-xs font-semibold text-[var(--text-muted)]">— {t.customerName}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
