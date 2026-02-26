'use client';

import { useState, type FormEvent } from 'react';
import { Mail, Lock, Loader2 } from 'lucide-react';
import AuthCard from '@/app/components/AuthCard';
import GoogleButton from '@/app/components/GoogleButton';

export default function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    console.log('Signup submitted:', { email, password });
    setTimeout(() => setLoading(false), 1500);
  }

  return (
    <AuthCard title="Create your account" subtitle="Start discovering what makes content go viral">
      {/* Google */}
      <GoogleButton
        label="Sign up with Google"
        onClick={() => console.log('Google sign-up clicked')}
      />

      {/* Divider */}
      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-white/[0.06]" />
        <span className="text-xs text-zinc-500">or</span>
        <div className="h-px flex-1 bg-white/[0.06]" />
      </div>

      {/* Error banner */}
      {error && (
        <div className="mb-4 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Email */}
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-zinc-500">
            <Mail size={16} strokeWidth={2} />
          </div>
          <input
            type="email"
            required
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-12 w-full rounded-xl border border-white/[0.06] bg-zinc-900/80 pl-10 pr-4 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-pink-500/40 focus:outline-none"
          />
        </div>

        {/* Password */}
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-zinc-500">
            <Lock size={16} strokeWidth={2} />
          </div>
          <input
            type="password"
            required
            minLength={8}
            placeholder="Password (min 8 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="h-12 w-full rounded-xl border border-white/[0.06] bg-zinc-900/80 pl-10 pr-4 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-pink-500/40 focus:outline-none"
          />
        </div>

        {/* Confirm Password */}
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-zinc-500">
            <Lock size={16} strokeWidth={2} />
          </div>
          <input
            type="password"
            required
            minLength={8}
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="h-12 w-full rounded-xl border border-white/[0.06] bg-zinc-900/80 pl-10 pr-4 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-pink-500/40 focus:outline-none"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="flex h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 text-sm font-semibold text-white shadow-lg shadow-pink-500/20 transition-all duration-200 hover:brightness-110 disabled:opacity-70"
        >
          {loading ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            'Create Account'
          )}
        </button>
      </form>

      {/* Footer */}
      <p className="mt-6 text-center text-sm text-zinc-400">
        Already have an account?{' '}
        <a href="/login" className="font-medium text-pink-400 transition-colors hover:text-pink-300">
          Log in
        </a>
      </p>
    </AuthCard>
  );
}
