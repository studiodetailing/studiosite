'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { LogOut, Trash2, Plus, ExternalLink } from 'lucide-react';
import type {
  ContactMessage,
  GalleryItem,
  MediaType,
  ServicePackage,
  Testimonial,
  UpcomingItem,
  UpcomingTag,
  VehiclePrice,
} from '@/lib/types';
import { MediaUploader } from './MediaUploader';
import { MediaPreview } from '../MediaCard';
import { ThemeToggle } from '../ThemeToggle';

type Tab = 'gallery' | 'services' | 'upcoming' | 'testimonials' | 'enquiries';

export function AdminDashboardClient({ username }: { username: string }) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('gallery');
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [services, setServices] = useState<ServicePackage[]>([]);
  const [upcoming, setUpcoming] = useState<UpcomingItem[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [enquiries, setEnquiries] = useState<ContactMessage[]>([]);

  // Gallery Form
  const [gTitle, setGTitle] = useState('');
  const [gCategory, setGCategory] = useState('Ceramic Coating');
  const [gMediaUrl, setGMediaUrl] = useState('');
  const [gMediaType, setGMediaType] = useState<MediaType>('IMAGE');
  const [gCarousel, setGCarousel] = useState(false);

  // Service Form
  const [sName, setSName] = useState('');
  const [sCategory, setSCategory] = useState('Paint Protection');
  const [sIcon, setSIcon] = useState('✨');
  const [sDesc, setSDesc] = useState('');
  const [sFeaturesText, setSFeaturesText] = useState('');
  const [sPrices, setSPrices] = useState<VehiclePrice[]>([
    { vehicleType: 'Hatchback', price: '₹', originalPrice: '' },
    { vehicleType: 'Sedan', price: '₹', originalPrice: '' },
    { vehicleType: 'SUV', price: '₹', originalPrice: '' },
  ]);

  // Upcoming Form
  const [uTitle, setUTitle] = useState('');
  const [uDesc, setUDesc] = useState('');
  const [uTag, setUTag] = useState<UpcomingTag>('Upcoming');
  const [uLaunchDate, setULaunchDate] = useState('');
  const [uMediaUrl, setUMediaUrl] = useState('');
  const [uMediaType, setUMediaType] = useState<MediaType>('IMAGE');

  // Testimonial Form
  const [tName, setTName] = useState('');
  const [tMessage, setTMessage] = useState('');
  const [tRating, setTRating] = useState(5);

  const loadAll = useCallback(async () => {
    try {
      const [gRes, sRes, uRes, tRes, eRes] = await Promise.all([
        fetch('/api/admin/gallery'),
        fetch('/api/admin/services'),
        fetch('/api/admin/upcoming'),
        fetch('/api/admin/testimonials'),
        fetch('/api/admin/contacts'),
      ]);
      if (gRes.status === 401) {
        router.push('/admin/login');
        return;
      }
      if (!gRes.ok) {
        const errData = await gRes.json().catch(() => ({}));
        setErrorMsg(errData.error || 'Failed to load admin data.');
        return;
      }
      if (gRes.ok) setGallery(await gRes.json());
      if (sRes.ok) setServices(await sRes.json());
      if (uRes.ok) setUpcoming(await uRes.json());
      if (tRes.ok) setTestimonials(await tRes.json());
      if (eRes.ok) setEnquiries(await eRes.json());
    } catch {
      setErrorMsg('Failed to load admin data. Check MongoDB connection in .env.local.');
    }
  }, [router]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  function notify(msg: string) {
    setErrorMsg('');
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3000);
  }

  async function apiAction(url: string, method: string, body?: unknown) {
    setErrorMsg('');
    const res = await fetch(url, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setErrorMsg(data.error || 'Action failed');
      return null;
    }
    return data;
  }

  async function handleLogout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
    router.refresh();
  }

  async function addGalleryItem(e: React.FormEvent) {
    e.preventDefault();
    const created = await apiAction('/api/admin/gallery', 'POST', {
      title: gTitle,
      category: gCategory,
      mediaUrl: gMediaUrl,
      mediaType: gMediaType,
      featuredOnCarousel: gCarousel,
    });
    if (!created) return;
    setGTitle('');
    setGMediaUrl('');
    setGCarousel(false);
    await loadAll();
    notify('Media item added!');
  }

  async function toggleCarousel(item: GalleryItem) {
    await apiAction(`/api/admin/gallery/${item.id}`, 'PUT', {
      featuredOnCarousel: !item.featuredOnCarousel,
    });
    await loadAll();
  }

  async function addService(e: React.FormEvent) {
    e.preventDefault();
    const features = sFeaturesText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const cleanPrices = sPrices.filter((p) => p.vehicleType.trim() && p.price.trim());

    const created = await apiAction('/api/admin/services', 'POST', {
      name: sName,
      category: sCategory,
      icon: sIcon,
      description: sDesc,
      features,
      prices: cleanPrices,
      active: true,
    });
    if (!created) return;
    setSName('');
    setSDesc('');
    setSFeaturesText('');
    await loadAll();
    notify('Service & prices saved!');
  }

  async function addUpcoming(e: React.FormEvent) {
    e.preventDefault();
    const created = await apiAction('/api/admin/upcoming', 'POST', {
      title: uTitle,
      description: uDesc,
      tag: uTag,
      launchDate: uLaunchDate,
      mediaUrl: uMediaUrl,
      mediaType: uMediaType,
      active: true,
    });
    if (!created) return;
    setUTitle('');
    setUDesc('');
    setULaunchDate('');
    setUMediaUrl('');
    await loadAll();
    notify('Upcoming item added!');
  }

  async function addTestimonial(e: React.FormEvent) {
    e.preventDefault();
    const created = await apiAction('/api/admin/testimonials', 'POST', {
      customerName: tName,
      message: tMessage,
      rating: tRating,
    });
    if (!created) return;
    setTName('');
    setTMessage('');
    await loadAll();
    notify('Testimonial added!');
  }

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: 'gallery', label: 'Gallery & Videos', count: gallery.length },
    { id: 'services', label: 'Services & Prices', count: services.length },
    { id: 'upcoming', label: 'Upcoming & Offers', count: upcoming.length },
    { id: 'testimonials', label: 'Testimonials', count: testimonials.length },
    { id: 'enquiries', label: 'Enquiries', count: enquiries.length },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      {/* Top Bar */}
      <header className="border-b border-[var(--border)] bg-[var(--bg-alt)]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-mark.svg" alt="Logo" width={30} height={30} />
            <div>
              <h1 className="font-heading text-base font-bold text-[var(--text)]">Studio Admin</h1>
              <p className="text-xs text-[var(--text-muted)]">Signed in as {username}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--text)]"
            >
              View Live Site <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--surface-2)] px-3 py-1.5 text-xs font-semibold text-[var(--text)] hover:bg-[#ef5350] hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" /> Logout
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1200px] px-6 py-8">
        {/* Tabs */}
        <div className="mb-6 flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                tab === t.id
                  ? 'bg-[#ff7a3d] text-[#14100d]'
                  : 'border border-[#2c2c30] bg-[#1b1b1e] text-[#a8a6a1] hover:text-white'
              }`}
            >
              {t.label} ({t.count})
            </button>
          ))}
        </div>

        {statusMsg && (
          <div className="mb-4 rounded-lg bg-[#3ecf8e]/15 px-4 py-2.5 text-sm text-[#3ecf8e]">
            {statusMsg}
          </div>
        )}
        {errorMsg && (
          <div className="mb-4 rounded-lg bg-[#ef5350]/15 px-4 py-2.5 text-sm text-[#ef5350]">
            {errorMsg}
          </div>
        )}

        {/* TAB 1: GALLERY & VIDEOS */}
        {tab === 'gallery' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={addGalleryItem}
              className="space-y-4 rounded-2xl border border-[#2c2c30] bg-[#1b1b1e] p-6 lg:col-span-5"
            >
              <h2 className="font-heading text-lg font-bold text-white">Add Photo or Video</h2>
              <input
                type="text"
                required
                value={gTitle}
                onChange={(e) => setGTitle(e.target.value)}
                placeholder="Title (e.g. Creta 9H Ceramic Gloss)"
                className="w-full rounded-lg border border-[#2c2c30] bg-[#151517] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#ff7a3d]"
              />
              <input
                type="text"
                required
                value={gCategory}
                onChange={(e) => setGCategory(e.target.value)}
                placeholder="Category (Ceramic Coating, PPF, Interior Cleaning...)"
                className="w-full rounded-lg border border-[#2c2c30] bg-[#151517] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#ff7a3d]"
              />

              <MediaUploader
                folder="gallery"
                mediaUrl={gMediaUrl}
                mediaType={gMediaType}
                onChange={(url, type) => {
                  setGMediaUrl(url);
                  setGMediaType(type);
                }}
              />

              <label className="flex items-center gap-2 text-xs text-[#d4d2cd]">
                <input
                  type="checkbox"
                  checked={gCarousel}
                  onChange={(e) => setGCarousel(e.target.checked)}
                  className="accent-[#ff7a3d]"
                />
                Show on Home Hero Carousel
              </label>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#ff7a3d] py-2.5 text-sm font-semibold text-[#14100d] hover:bg-[#e85d25]"
              >
                Save to Gallery
              </button>
            </form>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {gallery.map((item) => (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-xl border border-[#2c2c30] bg-[#1b1b1e]"
                >
                  <MediaPreview
                    url={item.mediaUrl}
                    mediaType={item.mediaType}
                    alt={item.title}
                    className="h-44 w-full object-cover"
                  />
                  <div className="space-y-2 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                        <p className="text-xs text-[#a8a6a1]">
                          {item.category} • {item.mediaType}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={async () => {
                          await apiAction(`/api/admin/gallery/${item.id}`, 'DELETE');
                          await loadAll();
                          notify('Deleted');
                        }}
                        className="text-[#a8a6a1] hover:text-[#ef5350]"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleCarousel(item)}
                      className={`rounded px-2.5 py-1 text-[11px] font-semibold ${
                        item.featuredOnCarousel
                          ? 'bg-[#ff7a3d]/20 text-[#ff7a3d]'
                          : 'bg-[#232326] text-[#a8a6a1]'
                      }`}
                    >
                      {item.featuredOnCarousel ? '★ On Home Carousel' : 'Add to Home Carousel'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: SERVICES & PRICES */}
        {tab === 'services' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={addService}
              className="space-y-4 rounded-2xl border border-[#2c2c30] bg-[#1b1b1e] p-6 lg:col-span-5"
            >
              <h2 className="font-heading text-lg font-bold text-white">Add Service &amp; Prices</h2>
              <div className="grid grid-cols-4 gap-2">
                <input
                  type="text"
                  value={sIcon}
                  onChange={(e) => setSIcon(e.target.value)}
                  placeholder="✨"
                  className="col-span-1 rounded-lg border border-[#2c2c30] bg-[#151517] px-3 py-2 text-center text-sm text-white"
                />
                <input
                  type="text"
                  required
                  value={sName}
                  onChange={(e) => setSName(e.target.value)}
                  placeholder="Service Name"
                  className="col-span-3 rounded-lg border border-[#2c2c30] bg-[#151517] px-3 py-2 text-sm text-white"
                />
              </div>
              <input
                type="text"
                required
                value={sCategory}
                onChange={(e) => setSCategory(e.target.value)}
                placeholder="Category (Paint Protection, Interior Care...)"
                className="w-full rounded-lg border border-[#2c2c30] bg-[#151517] px-3 py-2 text-sm text-white"
              />
              <textarea
                rows={2}
                required
                value={sDesc}
                onChange={(e) => setSDesc(e.target.value)}
                placeholder="Short description"
                className="w-full rounded-lg border border-[#2c2c30] bg-[#151517] px-3 py-2 text-sm text-white"
              />
              <textarea
                rows={3}
                value={sFeaturesText}
                onChange={(e) => setSFeaturesText(e.target.value)}
                placeholder="Features (one per line, e.g. 3-Step Paint Correction)"
                className="w-full rounded-lg border border-[#2c2c30] bg-[#151517] px-3 py-2 text-xs text-white"
              />

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#a8a6a1]">Vehicle Pricing</span>
                  <button
                    type="button"
                    onClick={() =>
                      setSPrices((prev) => [...prev, { vehicleType: '', price: '₹', originalPrice: '' }])
                    }
                    className="inline-flex items-center gap-1 text-xs text-[#ff7a3d]"
                  >
                    <Plus className="h-3 w-3" /> Add Row
                  </button>
                </div>
                {sPrices.map((row, idx) => (
                  <div key={idx} className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={row.vehicleType}
                      onChange={(e) => {
                        const copy = [...sPrices];
                        copy[idx] = { ...copy[idx], vehicleType: e.target.value };
                        setSPrices(copy);
                      }}
                      placeholder="Vehicle"
                      className="rounded border border-[#2c2c30] bg-[#151517] px-2.5 py-1.5 text-xs text-white"
                    />
                    <input
                      type="text"
                      value={row.price}
                      onChange={(e) => {
                        const copy = [...sPrices];
                        copy[idx] = { ...copy[idx], price: e.target.value };
                        setSPrices(copy);
                      }}
                      placeholder="Price"
                      className="rounded border border-[#2c2c30] bg-[#151517] px-2.5 py-1.5 text-xs text-white"
                    />
                    <input
                      type="text"
                      value={row.originalPrice || ''}
                      onChange={(e) => {
                        const copy = [...sPrices];
                        copy[idx] = { ...copy[idx], originalPrice: e.target.value };
                        setSPrices(copy);
                      }}
                      placeholder="MRP (opt)"
                      className="rounded border border-[#2c2c30] bg-[#151517] px-2.5 py-1.5 text-xs text-white"
                    />
                  </div>
                ))}
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#ff7a3d] py-2.5 text-sm font-semibold text-[#14100d] hover:bg-[#e85d25]"
              >
                Save Service Package
              </button>
            </form>

            <div className="space-y-4 lg:col-span-7">
              {services.map((s) => (
                <div
                  key={s.id}
                  className="rounded-xl border border-[#2c2c30] bg-[#1b1b1e] p-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-heading text-base font-bold text-white">
                        {s.icon} {s.name}
                      </h3>
                      <p className="text-xs text-[#a8a6a1]">{s.description}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={async () => {
                          await apiAction(`/api/admin/services/${s.id}`, 'PUT', { active: !s.active });
                          await loadAll();
                        }}
                        className={`rounded px-2.5 py-1 text-xs font-semibold ${
                          s.active ? 'bg-[#3ecf8e]/15 text-[#3ecf8e]' : 'bg-[#232326] text-[#a8a6a1]'
                        }`}
                      >
                        {s.active ? 'Active' : 'Hidden'}
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await apiAction(`/api/admin/services/${s.id}`, 'DELETE');
                          await loadAll();
                          notify('Service deleted');
                        }}
                        className="text-[#a8a6a1] hover:text-[#ef5350]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {s.prices.map((p, idx) => (
                      <span
                        key={idx}
                        className="rounded-md bg-[#151517] px-3 py-1 text-xs text-[#f2f1ee]"
                      >
                        {p.vehicleType}: <strong className="text-[#ff7a3d]">{p.price}</strong>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: UPCOMING & OFFERS */}
        {tab === 'upcoming' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={addUpcoming}
              className="space-y-4 rounded-2xl border border-[#2c2c30] bg-[#1b1b1e] p-6 lg:col-span-5"
            >
              <h2 className="font-heading text-lg font-bold text-white">Add Upcoming / Offer</h2>
              <input
                type="text"
                required
                value={uTitle}
                onChange={(e) => setUTitle(e.target.value)}
                placeholder="Title (e.g. Graphene Coating Launch)"
                className="w-full rounded-lg border border-[#2c2c30] bg-[#151517] px-3.5 py-2.5 text-sm text-white"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={uTag}
                  onChange={(e) => setUTag(e.target.value as UpcomingTag)}
                  className="rounded-lg border border-[#2c2c30] bg-[#151517] px-3 py-2 text-sm text-white"
                >
                  <option value="Upcoming">Upcoming</option>
                  <option value="Limited Offer">Limited Offer</option>
                  <option value="New Launch">New Launch</option>
                </select>
                <input
                  type="text"
                  value={uLaunchDate}
                  onChange={(e) => setULaunchDate(e.target.value)}
                  placeholder="Date / Valid till"
                  className="rounded-lg border border-[#2c2c30] bg-[#151517] px-3 py-2 text-sm text-white"
                />
              </div>
              <textarea
                rows={3}
                required
                value={uDesc}
                onChange={(e) => setUDesc(e.target.value)}
                placeholder="Details about the upcoming service or offer..."
                className="w-full rounded-lg border border-[#2c2c30] bg-[#151517] px-3.5 py-2.5 text-sm text-white"
              />

              <MediaUploader
                folder="upcoming"
                mediaUrl={uMediaUrl}
                mediaType={uMediaType}
                onChange={(url, type) => {
                  setUMediaUrl(url);
                  setUMediaType(type);
                }}
              />

              <button
                type="submit"
                className="w-full rounded-lg bg-[#ff7a3d] py-2.5 text-sm font-semibold text-[#14100d] hover:bg-[#e85d25]"
              >
                Publish Upcoming Item
              </button>
            </form>

            <div className="space-y-4 lg:col-span-7">
              {upcoming.map((u) => (
                <div
                  key={u.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-[#2c2c30] bg-[#1b1b1e] p-5 sm:flex-row"
                >
                  <div className="space-y-1">
                    <span className="inline-block rounded-full bg-[#ff7a3d]/15 px-2.5 py-0.5 text-xs font-semibold text-[#ff7a3d]">
                      {u.tag} {u.launchDate ? `• ${u.launchDate}` : ''}
                    </span>
                    <h3 className="font-heading text-base font-bold text-white">{u.title}</h3>
                    <p className="text-xs text-[#a8a6a1]">{u.description}</p>
                  </div>
                  <div className="flex shrink-0 items-start gap-2">
                    <button
                      type="button"
                      onClick={async () => {
                        await apiAction(`/api/admin/upcoming/${u.id}`, 'PUT', { active: !u.active });
                        await loadAll();
                      }}
                      className={`rounded px-2.5 py-1 text-xs font-semibold ${
                        u.active ? 'bg-[#3ecf8e]/15 text-[#3ecf8e]' : 'bg-[#232326] text-[#a8a6a1]'
                      }`}
                    >
                      {u.active ? 'Active' : 'Hidden'}
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        await apiAction(`/api/admin/upcoming/${u.id}`, 'DELETE');
                        await loadAll();
                        notify('Deleted');
                      }}
                      className="text-[#a8a6a1] hover:text-[#ef5350]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: TESTIMONIALS */}
        {tab === 'testimonials' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={addTestimonial}
              className="space-y-4 rounded-2xl border border-[#2c2c30] bg-[#1b1b1e] p-6 lg:col-span-5"
            >
              <h2 className="font-heading text-lg font-bold text-white">Add Customer Review</h2>
              <input
                type="text"
                required
                value={tName}
                onChange={(e) => setTName(e.target.value)}
                placeholder="Customer Name (e.g. Rohan S.)"
                className="w-full rounded-lg border border-[#2c2c30] bg-[#151517] px-3.5 py-2.5 text-sm text-white"
              />
              <select
                value={tRating}
                onChange={(e) => setTRating(Number(e.target.value))}
                className="w-full rounded-lg border border-[#2c2c30] bg-[#151517] px-3.5 py-2.5 text-sm text-white"
              >
                {[5, 4, 3, 2, 1].map((r) => (
                  <option key={r} value={r}>
                    {r} Stars
                  </option>
                ))}
              </select>
              <textarea
                rows={3}
                required
                value={tMessage}
                onChange={(e) => setTMessage(e.target.value)}
                placeholder="Review message..."
                className="w-full rounded-lg border border-[#2c2c30] bg-[#151517] px-3.5 py-2.5 text-sm text-white"
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-[#ff7a3d] py-2.5 text-sm font-semibold text-[#14100d]"
              >
                Save Review
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="flex items-start justify-between gap-4 rounded-xl border border-[#2c2c30] bg-[#1b1b1e] p-5"
                >
                  <div>
                    <div className="text-sm text-[#ff7a3d]">{'★'.repeat(t.rating)}</div>
                    <p className="mt-1 text-sm text-white">&ldquo;{t.message}&rdquo;</p>
                    <p className="mt-2 text-xs text-[#a8a6a1]">— {t.customerName}</p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await apiAction(`/api/admin/testimonials/${t.id}`, 'DELETE');
                      await loadAll();
                      notify('Deleted');
                    }}
                    className="text-[#a8a6a1] hover:text-[#ef5350]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: ENQUIRIES */}
        {tab === 'enquiries' && (
          <div className="space-y-3">
            {enquiries.length === 0 ? (
              <div className="rounded-xl border border-[#2c2c30] bg-[#1b1b1e] p-8 text-center text-sm text-[#a8a6a1]">
                No contact enquiries yet.
              </div>
            ) : (
              enquiries.map((e) => (
                <div
                  key={e.id}
                  className="rounded-xl border border-[#2c2c30] bg-[#1b1b1e] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-heading text-sm font-bold text-white">
                      {e.name} <span className="font-normal text-[#a8a6a1]">({e.email})</span>
                    </h3>
                    <span className="text-xs text-[#a8a6a1]">
                      {new Date(e.createdAt).toLocaleString()}
                    </span>
                  </div>
                  {e.phone && <p className="mt-1 text-xs text-[#ff7a3d]">📞 {e.phone}</p>}
                  <p className="mt-2 text-sm text-[#d4d2cd]">{e.message}</p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
