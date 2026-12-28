import type { Metadata } from 'next';
import { getGalleryItems } from '@/lib/data';
import { GalleryFilterGrid } from '@/components/GalleryFilterGrid';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Gallery & Videos',
  description:
    'See real car & bike detailing photos and videos from The Detailing Studio Pune — Ceramic Coating, PPF, Interior Deep Clean, and Rubbing.',
};

export default async function GalleryPage() {
  const items = await getGalleryItems();

  return (
    <section className="mx-auto max-w-[1140px] px-6 py-16">
      <div className="mb-10 max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
          Studio Showcase
        </span>
        <h1 className="font-heading mt-2 text-3xl font-extrabold text-[var(--text)] md:text-4xl">
          Work Gallery — Photos &amp; Videos
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
          Real before/after transformations, ceramic gloss finishes, and PPF installations from our
          Pune studio.
        </p>
      </div>

      <GalleryFilterGrid items={items} />
    </section>
  );
}
