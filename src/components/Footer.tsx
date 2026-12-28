'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg-alt)]">
      <div className="mx-auto grid max-w-[1140px] gap-8 px-6 py-12 md:grid-cols-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-mark.svg" alt="The Detailing Studio logo" width={30} height={30} />
            <span className="font-heading text-base font-bold text-[var(--text)]">The Detailing Studio</span>
          </div>
          <p className="text-sm leading-relaxed text-[var(--text-muted)]">
            Pune&apos;s trusted destination for car &amp; bike detailing, 9H ceramic coating &amp; PPF.
          </p>
        </div>

        <div className="flex flex-col gap-2 text-sm">
          <h4 className="font-heading mb-1 font-semibold text-[var(--text)]">Explore</h4>
          <Link href="/services" className="text-[var(--text-muted)] hover:text-[var(--accent)]">Services &amp; Prices</Link>
          <Link href="/gallery" className="text-[var(--text-muted)] hover:text-[var(--accent)]">Gallery &amp; Videos</Link>
          <Link href="/testimonials" className="text-[var(--text-muted)] hover:text-[var(--accent)]">Testimonials</Link>
          <Link href="/about" className="text-[var(--text-muted)] hover:text-[var(--accent)]">About Us</Link>
        </div>

        <div className="flex flex-col gap-2 text-sm">
          <h4 className="font-heading mb-1 font-semibold text-[var(--text)]">Get in Touch</h4>
          <a href="tel:+918983825445" className="text-[var(--text-muted)] hover:text-[var(--accent)]">📞 +91 89838 25445</a>
          <a href="https://wa.me/918983825445" target="_blank" rel="noopener noreferrer" className="text-[var(--text-muted)] hover:text-[#25d366]">
            💬 WhatsApp Us
          </a>
          <a href="https://maps.app.goo.gl/DMJyLhXveHgpwHK4A" target="_blank" rel="noopener noreferrer" className="text-[var(--text-muted)] hover:text-[var(--accent)]">
            📍 Country Club Road, Near More Mall, Pune
          </a>
          <a href="https://www.instagram.com/the_detailing_studio_/" target="_blank" rel="noopener noreferrer" className="text-[var(--text-muted)] hover:text-[var(--accent)]">
            📷 Instagram (@the_detailing_studio_)
          </a>
        </div>

        <div className="space-y-3">
          <h4 className="font-heading font-semibold text-[var(--text)]">Ready for a makeover?</h4>
          <Link
            href="/contact"
            className="inline-block rounded-md bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-strong)]"
          >
            Book a Free Quote
          </Link>
          <div>
            <Link href="/admin" className="text-xs text-[var(--text-subtle)] hover:text-[var(--text-muted)]">
              Studio Admin →
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--border)] py-4 text-center text-xs text-[var(--text-subtle)]">
        © {new Date().getFullYear()} The Detailing Studio (Aarohi Washing Centre). All rights reserved.
      </div>
    </footer>
  );
}
