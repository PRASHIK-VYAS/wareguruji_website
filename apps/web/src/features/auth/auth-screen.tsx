'use client';

import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { LoginForm } from '@/features/auth/login-form';
import { SignupForm } from '@/features/auth/signup-form';
import { GlassPanel } from '@/components/ui/glass-panel';
import { cn } from '@/lib/utils';

export function AuthScreen() {
  const search = useSearchParams();
  const initial = search.get('mode') === 'register' ? 'register' : 'login';
  const [mode, setMode] = useState<'login' | 'register'>(initial);
  const title = useMemo(() => (mode === 'login' ? 'Account login' : 'Create account'), [mode]);

  return (
    <div className="mx-auto max-w-lg px-4">
      <GlassPanel className="overflow-hidden p-0">
        <div className="border-b border-border/70 bg-ink-900 px-6 py-5 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron-300">wareguruji.com</p>
          <h1 className="mt-2 font-heading text-2xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-2 text-sm text-cream-100/70">Choose Login or Register, then pick your role.</p>
        </div>
        <div className="flex gap-2 border-b border-border bg-cream-50/80 p-3">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={cn(
              'flex-1 rounded-pill px-4 py-2 text-sm font-semibold transition',
              mode === 'login' ? 'bg-green-700 text-white' : 'bg-white text-ink-700',
            )}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={cn(
              'flex-1 rounded-pill px-4 py-2 text-sm font-semibold transition',
              mode === 'register' ? 'bg-green-700 text-white' : 'bg-white text-ink-700',
            )}
          >
            Register
          </button>
        </div>
        <div className="p-4 md:p-6">
          {mode === 'login' ? <LoginForm embedded /> : <SignupForm embedded />}
        </div>
      </GlassPanel>
    </div>
  );
}
