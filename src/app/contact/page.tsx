import type { Metadata } from 'next';
import { ContactForm } from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Book a car or bike detailing slot at The Detailing Studio, Country Club Road, Pune. Call, WhatsApp, or send an online enquiry.',
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-[1140px] px-6 py-16">
      <div className="mb-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
          Contact Us
        </span>
        <h1 className="font-heading mt-2 text-3xl font-extrabold text-[var(--text)] md:text-4xl">
          Let&apos;s Talk About Your Car or Bike
        </h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7 lg:col-span-6">
          <h2 className="font-heading mb-4 text-xl font-bold text-[var(--text)]">Send an Enquiry</h2>
          <ContactForm />
        </div>

        <div className="space-y-6 lg:col-span-6">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-7">
            <h2 className="font-heading text-xl font-bold text-[var(--text)]">Visit / Call Us</h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              Aarohi Washing Centre, Country Club Road,
              <br />
              Near More Mall Supermarket, Pune, Maharashtra - 411060
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="tel:+918983825445"
                className="rounded-lg border border-[var(--border)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                📞 Call +91 89838 25445
              </a>
              <a
                href="https://wa.me/918983825445"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-[#25d366] px-4 py-2.5 text-sm font-semibold text-[#06210f] transition hover:brightness-110"
              >
                💬 WhatsApp
              </a>
            </div>

            <div className="mt-3 flex flex-wrap gap-2.5">
              <a
                href="https://www.instagram.com/the_detailing_studio_/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-[var(--border)] px-3.5 py-2 text-xs font-medium text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--text)]"
              >
                📷 Instagram
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61567152254009"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-[var(--border)] px-3.5 py-2 text-xs font-medium text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--text)]"
              >
                👍 Facebook
              </a>
              <a
                href="https://maps.app.goo.gl/DMJyLhXveHgpwHK4A"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-[var(--border)] px-3.5 py-2 text-xs font-medium text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--text)]"
              >
                🧭 Google Maps Directions
              </a>
            </div>
          </div>

          <iframe
            title="The Detailing Studio Location"
            className="h-72 w-full rounded-2xl border border-[var(--border)]"
            src="https://maps.google.com/maps?q=Country%20Club%20Road%20near%20More%20Mall%20Supermarket%20Pune&t=&z=15&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
