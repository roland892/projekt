'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '../../../lib/supabase';
import Button from '../../../components/ui/button';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        setError(
          authError.message === 'Invalid login credentials'
            ? 'Hoppá, hibás e-mail cím vagy jelszó!'
            : authError.message
        );
      } else {
        router.push('/dashboard');
        router.refresh();
      }
    } catch (err) {
      setError('Hiba történt a bejelentkezés során. Próbáld meg újra!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      {/* Background Mesh */}
      <div className="mesh-bg"></div>
      
      <Link href="/" className="login-logo-link">
        🔑 KAPU-NYITÓ
      </Link>

      <div className="glass-panel login-card">
        <h2 className="login-title">Bejelentkezés</h2>
        <p className="login-subtitle">Add meg a hitelesítő adataidat a kapu vezérléséhez</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label className="form-label" htmlFor="email">E-mail cím</label>
            <input
              type="email"
              id="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="pelda@email.hu"
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">Jelszó</label>
            <input
              type="password"
              id="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              disabled={loading}
            />
          </div>

          <Button type="submit" variant="primary" fullWidth disabled={loading}>
            {loading ? 'Bejelentkezés...' : 'Bejelentkezés'}
          </Button>
        </form>

        <div className="login-footer">
          <Link href="/" className="back-link">
            ← Vissza a főoldalra
          </Link>
        </div>
      </div>
    </div>
  );
}
