'use client';

import { useState } from 'react';

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSuccess('');
    setError('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Something went wrong. Please call or WhatsApp us.');
        return;
      }
      setSuccess(data.message || "Thanks! We'll get back to you soon.");
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch {
      setError('Network error — please try again or WhatsApp us directly.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-[var(--text)]">
          Name *
        </label>
        <input
          id="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-alt)] px-4 py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-[var(--text)]">
          Email *
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-alt)] px-4 py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
        />
      </div>

      <div>
        <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-[var(--text)]">
          Phone / WhatsApp
        </label>
        <input
          id="phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+91 98765 43210"
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-alt)] px-4 py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-[var(--text)]">
          Message *
        </label>
        <textarea
          id="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us your car/bike model & service needed (e.g. Ceramic Coating, PPF, Wash)"
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-alt)] px-4 py-2.5 text-sm text-[var(--text)] outline-none focus:border-[var(--accent)]"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-strong)] disabled:opacity-50"
      >
        {submitting ? 'Sending...' : 'Send Enquiry'}
      </button>

      {success && <p className="rounded-lg bg-[#3ecf8e]/10 p-3 text-sm text-[#3ecf8e]">{success}</p>}
      {error && <p className="rounded-lg bg-[#ef5350]/10 p-3 text-sm text-[#ef5350]">{error}</p>}
    </form>
  );
}
