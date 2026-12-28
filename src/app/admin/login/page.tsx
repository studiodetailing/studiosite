'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Invalid credentials');
        return;
      }
      router.push('/admin');
      router.refresh();
    } catch {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0d0d0f] px-4">
      <div className="w-full max-w-md rounded-2xl border border-[#2c2c30] bg-[#1b1b1e] p-8 shadow-2xl">
        <div className="mb-6 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-mark.svg" alt="The Detailing Studio" width={44} height={44} className="mx-auto mb-3" />
          <h1 className="font-heading text-2xl font-bold text-white">Studio Admin</h1>
          <p className="mt-1 text-xs text-[#a8a6a1]">Manage photos, videos, prices &amp; upcoming offers</p>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#a8a6a1]">Username</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              className="w-full rounded-lg border border-[#2c2c30] bg-[#151517] px-4 py-2.5 text-sm text-white outline-none focus:border-[#ff7a3d]"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#a8a6a1]">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg border border-[#2c2c30] bg-[#151517] px-4 py-2.5 text-sm text-white outline-none focus:border-[#ff7a3d]"
            />
          </div>

          {error && <p className="rounded-lg bg-[#ef5350]/10 p-2.5 text-xs text-[#ef5350]">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#ff7a3d] py-2.5 text-sm font-semibold text-[#14100d] transition hover:bg-[#e85d25] disabled:opacity-50"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link href="/" className="text-xs text-[#a8a6a1] hover:text-white">
            ← Back to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
