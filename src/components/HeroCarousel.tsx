'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { GalleryItem } from '@/lib/types';

export function HeroCarousel({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (items.length <= 1) return;
    const current = items[active];
    if (current?.mediaType === 'VIDEO') return; // pause auto-slide while on video
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % items.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [items, active]);

  if (items.length === 0) return null;

  const current = items[active] ?? items[0];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#2c2c30] bg-[#151517] shadow-2xl">
      <div className="relative aspect-[16/9] w-full max-h-[460px] bg-black">
        {current.mediaType === 'VIDEO' ? (
          <video
            key={current.mediaUrl}
            src={current.mediaUrl}
            controls
            playsInline
            className="h-full w-full object-cover"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={current.mediaUrl}
            alt={current.title}
            className="h-full w-full object-cover transition-opacity duration-500"
          />
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6">
          <span className="inline-block rounded-full bg-[#ff7a3d]/20 px-3 py-1 text-xs font-semibold text-[#ff7a3d]">
            {current.category}
          </span>
          <p className="font-heading mt-1.5 text-lg font-semibold text-white">{current.title}</p>
        </div>

        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => setActive((prev) => (prev - 1 + items.length) % items.length)}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white backdrop-blur transition hover:bg-[#ff7a3d] hover:text-black"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setActive((prev) => (prev + 1) % items.length)}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white backdrop-blur transition hover:bg-[#ff7a3d] hover:text-black"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {items.length > 1 && (
        <div className="flex items-center justify-center gap-2 bg-[#151517] py-3">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all ${
                idx === active ? 'w-7 bg-[#ff7a3d]' : 'w-2 bg-[#3a3a40] hover:bg-[#6e6c68]'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
