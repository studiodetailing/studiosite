'use client';

import { useMemo, useState } from 'react';
import { X, Expand } from 'lucide-react';
import type { GalleryItem } from '@/lib/types';
import { MediaPreview } from './MediaCard';

export function GalleryFilterGrid({ items }: { items: GalleryItem[] }) {
  const [category, setCategory] = useState('All');
  const [mediaFilter, setMediaFilter] = useState<'ALL' | 'IMAGE' | 'VIDEO'>('ALL');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((i) => i.category).filter(Boolean)));
    return ['All', ...unique];
  }, [items]);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const catOk = category === 'All' || item.category === category;
      const typeOk = mediaFilter === 'ALL' || item.mediaType === mediaFilter;
      return catOk && typeOk;
    });
  }, [items, category, mediaFilter]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                category === cat
                  ? 'bg-[var(--accent)] text-white'
                  : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--text)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1">
          {(['ALL', 'IMAGE', 'VIDEO'] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setMediaFilter(type)}
              className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                mediaFilter === type ? 'bg-[var(--accent)] text-white' : 'text-[var(--text-muted)] hover:text-[var(--text)]'
              }`}
            >
              {type === 'ALL' ? 'All Media' : type === 'IMAGE' ? 'Photos' : 'Videos'}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-12 text-center text-[var(--text-muted)]">
          No items match this filter yet.
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] transition duration-300 hover:-translate-y-1.5 hover:border-[var(--accent)]/60 hover:shadow-xl"
            >
              <div className="relative overflow-hidden">
                <MediaPreview
                  url={item.mediaUrl}
                  mediaType={item.mediaType}
                  alt={item.title}
                  className="h-60 w-full object-cover transition duration-500 group-hover:scale-105"
                />
                {item.mediaType === 'IMAGE' && (
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    aria-label={`Zoom ${item.title}`}
                    className="absolute right-3 top-3 rounded-full bg-black/60 p-2 text-white opacity-0 backdrop-blur transition group-hover:opacity-100 hover:bg-[var(--accent)]"
                  >
                    <Expand className="h-4 w-4" />
                  </button>
                )}
              </div>
              <div className="flex items-center justify-between gap-2 p-4">
                <div>
                  <h3 className="font-heading text-sm font-semibold text-[var(--text)]">{item.title}</h3>
                  <p className="text-xs text-[var(--text-muted)]">{item.category}</p>
                </div>
                <span className="rounded bg-[var(--surface-2)] px-2 py-0.5 text-[11px] font-medium text-[var(--accent)]">
                  {item.mediaType}
                </span>
              </div>
            </article>
          ))}
        </div>
      )}

      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl border border-[#2c2c30] bg-[#151517]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close lightbox"
              className="absolute right-3 top-3 z-10 rounded-full bg-black/70 p-2 text-white hover:bg-[var(--accent)]"
            >
              <X className="h-5 w-5" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightboxItem.mediaUrl}
              alt={lightboxItem.title}
              className="max-h-[80vh] w-full object-contain"
            />
            <div className="flex items-center justify-between px-5 py-3 text-sm text-white">
              <span className="font-heading font-semibold">{lightboxItem.title}</span>
              <span className="text-xs text-[#ff7a3d]">{lightboxItem.category}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
