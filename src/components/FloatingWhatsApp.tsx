'use client';

import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';

export function FloatingWhatsApp() {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <a
      href="https://wa.me/918983825445?text=Hi%2C%20I%20would%20like%20to%20book%20a%20detailing%20slot%20at%20The%20Detailing%20Studio."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="pulse-ring fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full bg-[#25d366] px-4 py-3 text-sm font-bold text-[#06210f] shadow-xl transition hover:scale-105"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
