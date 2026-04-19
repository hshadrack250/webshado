'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@webshado.com');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (res.ok) {
      router.push('/admin/dashboard');
      router.refresh();
      return;
    }

    const data = await res.json();
    setError(data.error || 'Login failed');
  }

  return (
    <div className="mx-auto max-w-md card">
      <h1 className="mb-5 text-2xl font-bold text-cyan-200">Admin Login</h1>
      <form onSubmit={handleLogin} className="space-y-4">
        <input className="w-full rounded-lg bg-slate-800 p-3" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        <input className="w-full rounded-lg bg-slate-800 p-3" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
        {error && <p className="text-red-400">{error}</p>}
        <button className="btn-primary w-full justify-center" type="submit">Sign in</button>
      </form>
    </div>
  );
}
