import Link from 'next/link';
import { getGalleryItems, getServicePackages, getTestimonials, getUpcomingItems } from '@/lib/data';
import { HeroCarousel } from '@/components/HeroCarousel';
import { MediaPreview } from '@/components/MediaCard';
import { BeforeAfterSlider } from '@/components/BeforeAfterSlider';
import { Reveal } from '@/components/Reveal';

export const dynamic = 'force-dynamic';

const VISUAL_PILLARS = [
  {
    title: '9H Ceramic Coating',
    subtitle: 'Hydrophobic mirror gloss',
    img: '/gallery/ceramic-coating-1.png',
    href: '/services',
  },
  {
    title: 'Self-Healing PPF',
    subtitle: 'Invisible stone-chip shield',
    img: '/gallery/ppf-1.png',
    href: '/services',
  },
  {
    title: 'Interior Deep Clean',
    subtitle: 'Steam & leather care',
    img: '/gallery/interior-clean-1.png',
    href: '/services',
  },
  {
    title: 'Rubbing & Polish',
    subtitle: 'Swirl & oxidation removal',
    img: '/gallery/rubbing-polish-1.png',
    href: '/services',
  },
];

const STEPS = [
  { num: '01', title: 'Book a Slot', desc: 'Call, WhatsApp, or fill our quick form in 30 seconds.' },
  { num: '02', title: 'Inspect & Quote', desc: 'Upfront vehicle inspection with transparent rate-card pricing.' },
  { num: '03', title: 'Drive Away Glossy', desc: 'Showroom-grade finish with after-care guidance.' },
];

export default async function HomePage() {
  const [gallery, services, upcoming, testimonials] = await Promise.all([
    getGalleryItems(),
    getServicePackages(true),
    getUpcomingItems(true),
    getTestimonials(),
  ]);

  const carouselItems = gallery.filter((g) => g.featuredOnCarousel);
  const heroSlides = carouselItems.length > 0 ? carouselItems : gallery.slice(0, 4);

  return (
    <div>
      {/* Hero Section with Ambient Glow */}
      <section className="hero-grid-bg border-b border-[var(--border)] bg-[var(--bg-alt)] py-14 md:py-20">
        <div className="mx-auto grid max-w-[1140px] items-center gap-10 px-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <span className="inline-block rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              Pune • Car &amp; Bike Detailing
            </span>
            <h1 className="font-heading text-4xl font-extrabold leading-tight tracking-tight text-[var(--text)] md:text-5xl">
              Showroom Shine, <span className="text-[var(--accent)]">Protected</span> for Years.
            </h1>
            <p className="text-base leading-relaxed text-[var(--text-muted)]">
              9H Ceramic Coating, Self-Healing PPF, Interior Deep Cleaning &amp; Foam Wash at Aarohi
              Washing Centre, Country Club Road, Pune. Transparent pricing, studio-grade results.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/services"
                className="btn-shine rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[var(--accent-strong)]"
              >
                View Prices &amp; Packages
              </Link>
              <a
                href="https://wa.me/918983825445"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-[#25d366] px-6 py-3 text-sm font-semibold text-[#06210f] transition hover:brightness-110"
              >
                💬 WhatsApp Quote
              </a>
            </div>
            <div className="flex gap-8 pt-2">
              <div>
                <div className="font-heading text-2xl font-bold text-[var(--text)]">6,200+</div>
                <div className="text-xs text-[var(--text-muted)]">Instagram Followers</div>
              </div>
              <div>
                <div className="font-heading text-2xl font-bold text-[var(--text)]">129+</div>
                <div className="text-xs text-[var(--text-muted)]">Before/After Posts</div>
              </div>
            </div>
          </div>

          <div className="animate-float-slow lg:col-span-6">
            <HeroCarousel items={heroSlides} />
          </div>
        </div>
      </section>

      {/* Visual Signature Pillars (Photo-first cards) */}
      <section className="py-14">
        <div className="mx-auto max-w-[1140px] px-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VISUAL_PILLARS.map((card, idx) => (
              <Reveal key={card.title} delay={idx * 80}>
                <Link
                  href={card.href}
                  className="group relative block h-64 overflow-hidden rounded-2xl border border-[var(--border)] bg-black shadow-lg"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.img}
                    alt={card.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <h3 className="font-heading text-base font-bold text-white group-hover:text-[#ff7a3d]">
                      {card.title}
                    </h3>
                    <p className="text-xs text-neutral-300">{card.subtitle}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Before / After Comparison */}
      <section className="border-y border-[var(--border)] bg-[var(--bg-alt)] py-16">
        <div className="mx-auto grid max-w-[1140px] items-center gap-10 px-6 lg:grid-cols-12">
          <Reveal className="space-y-4 lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              See The Difference
            </span>
            <h2 className="font-heading text-2xl font-bold text-[var(--text)] md:text-3xl">
              Multi-Stage Paint Correction &amp; Ceramic Gloss
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">
              Swirl marks, water spots, and dullness vanish under controlled studio lighting before we
              lock in the shine with 9H Ceramic or self-healing PPF.
            </p>
            <Link
              href="/gallery"
              className="inline-block rounded-lg border border-[var(--border)] px-5 py-2.5 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Watch Real Studio Reels &amp; Photos →
            </Link>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <BeforeAfterSlider />
          </Reveal>
        </div>
      </section>

      {/* Upcoming Things & Offers */}
      {upcoming.length > 0 && (
        <section className="border-b border-[var(--border)] py-16">
          <div className="mx-auto max-w-[1140px] px-6">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                  What&apos;s New
                </span>
                <h2 className="font-heading mt-1 text-2xl font-bold text-[var(--text)] md:text-3xl">
                  Upcoming Launches &amp; Studio Offers
                </h2>
              </div>
              <Link href="/contact" className="text-sm font-semibold text-[var(--accent)] hover:underline">
                Pre-book / Enquire →
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {upcoming.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 100}>
                  <article className="group overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] transition hover:-translate-y-1 hover:border-[var(--accent)]/50 hover:shadow-xl">
                    {item.mediaUrl && (
                      <div className="overflow-hidden">
                        <MediaPreview
                          url={item.mediaUrl}
                          mediaType={item.mediaType || 'IMAGE'}
                          alt={item.title}
                          className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <div className="space-y-2 p-6">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-[var(--accent)]/15 px-3 py-0.5 text-xs font-semibold text-[var(--accent)]">
                          {item.tag}
                        </span>
                        {item.launchDate && (
                          <span className="text-xs text-[var(--text-muted)]">{item.launchDate}</span>
                        )}
                      </div>
                      <h3 className="font-heading text-lg font-bold text-[var(--text)]">{item.title}</h3>
                      <p className="text-sm leading-relaxed text-[var(--text-muted)]">{item.description}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Services & Live Pricing Preview */}
      <section className="bg-[var(--bg-alt)] py-16">
        <div className="mx-auto max-w-[1140px] px-6">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                Transparent Rate Card
              </span>
              <h2 className="font-heading mt-1 text-2xl font-bold text-[var(--text)] md:text-3xl">
                Our Detailing Services &amp; Prices
              </h2>
            </div>
            <Link href="/services" className="text-sm font-semibold text-[var(--accent)] hover:underline">
              Full Pricing Details →
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 6).map((service, idx) => (
              <Reveal key={service.id} delay={idx * 70}>
                <article className="flex h-full flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 transition hover:-translate-y-1.5 hover:border-[var(--accent)]/50 hover:shadow-xl">
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-2xl">{service.icon}</span>
                      <span className="rounded bg-[var(--surface-2)] px-2.5 py-0.5 text-xs text-[var(--text-muted)]">
                        {service.category}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[var(--text)]">{service.name}</h3>
                    <p className="mt-1.5 text-sm text-[var(--text-muted)]">{service.description}</p>
                  </div>

                  {service.prices.length > 0 && (
                    <div className="mt-5 space-y-1.5 border-t border-[var(--border)] pt-4">
                      {service.prices.map((p, pIdx) => (
                        <div key={pIdx} className="flex items-center justify-between text-sm">
                          <span className="text-[var(--text-muted)]">{p.vehicleType}</span>
                          <span className="font-semibold text-[var(--text)]">
                            {p.originalPrice && (
                              <span className="mr-2 text-xs text-[var(--text-subtle)] line-through">
                                {p.originalPrice}
                              </span>
                            )}
                            <span className="text-[var(--accent)]">{p.price}</span>
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Step Process */}
      <section className="border-t border-[var(--border)] py-16">
        <div className="mx-auto max-w-[1140px] px-6">
          <div className="mb-10 text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
              How It Works
            </span>
            <h2 className="font-heading mt-1 text-2xl font-bold text-[var(--text)] md:text-3xl">
              3 Simple Steps to Showroom Gloss
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {STEPS.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 90}>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
                  <span className="font-heading text-3xl font-extrabold text-[var(--accent)]">
                    {step.num}
                  </span>
                  <h3 className="font-heading mt-2 text-lg font-bold text-[var(--text)]">{step.title}</h3>
                  <p className="mt-1.5 text-sm text-[var(--text-muted)]">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview (Photos & Videos) */}
      <section className="border-t border-[var(--border)] bg-[var(--bg-alt)] py-16">
        <div className="mx-auto max-w-[1140px] px-6">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                Real Work
              </span>
              <h2 className="font-heading mt-1 text-2xl font-bold text-[var(--text)] md:text-3xl">
                Recent Photos &amp; Videos
              </h2>
            </div>
            <Link href="/gallery" className="text-sm font-semibold text-[var(--accent)] hover:underline">
              Explore Full Gallery →
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.slice(0, 3).map((item, idx) => (
              <Reveal key={item.id} delay={idx * 90}>
                <div className="group overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] transition hover:-translate-y-1 hover:border-[var(--accent)]/50">
                  <div className="overflow-hidden">
                    <MediaPreview
                      url={item.mediaUrl}
                      mediaType={item.mediaType}
                      alt={item.title}
                      className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-heading text-sm font-semibold text-[var(--text)]">{item.title}</h3>
                    <p className="text-xs text-[var(--text-muted)]">{item.category}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      {testimonials.length > 0 && (
        <section className="border-t border-[var(--border)] py-16">
          <div className="mx-auto max-w-[1140px] px-6">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                  Customer Love
                </span>
                <h2 className="font-heading mt-1 text-2xl font-bold text-[var(--text)] md:text-3xl">
                  What Car &amp; Bike Owners Say
                </h2>
              </div>
              <Link href="/testimonials" className="text-sm font-semibold text-[var(--accent)] hover:underline">
                All Reviews →
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {testimonials.slice(0, 3).map((t, idx) => (
                <Reveal key={t.id} delay={idx * 90}>
                  <div className="h-full rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
                    <div className="mb-3 text-sm text-[var(--accent)]">
                      {'★'.repeat(t.rating)}{'☆'.repeat(Math.max(0, 5 - t.rating))}
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--text)]">&ldquo;{t.message}&rdquo;</p>
                    <p className="mt-4 text-xs font-semibold text-[var(--text-muted)]">— {t.customerName}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
