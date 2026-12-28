'use client';

import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export function BeforeAfterSlider({
  imageUrl = '/carousel/shop-2.png',
  title = '9H Ceramic Mirror Gloss & Paint Correction',
}: {
  imageUrl?: string;
  title?: string;
}) {
  const [pos, setPos] = useState(52);

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-black shadow-2xl select-none">
        {/* AFTER (Full Crisp Gloss) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt={`${title} — After`}
          className="h-full w-full object-cover saturate-125 contrast-105"
        />

        {/* BEFORE (Dull / Oxidized / Scratched look via filter + clip) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt={`${title} — Before`}
            className="h-full w-full object-cover brightness-75 contrast-75 saturate-50 blur-[0.6px]"
          />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
          Before (Dull &amp; Swirls)
        </span>
        <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-semibold text-white shadow">
          After (Ceramic Gloss)
        </span>

        {/* Divider Line & Handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-[var(--accent)] shadow-[0_0_12px_rgba(255,122,61,0.9)]"
          style={{ left: `${pos}%` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[var(--accent)] text-white shadow-lg">
            <MoveHorizontal className="h-5 w-5" />
          </div>
        </div>

        {/* Accessible Range Overlay */}
        <input
          type="range"
          min={5}
          max={95}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Drag to compare before and after detailing"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <p className="text-center text-xs text-[var(--text-muted)]">
        ↔️ Drag the slider left or right to see the paint-correction &amp; ceramic gloss difference
      </p>
    </div>
  );
}
