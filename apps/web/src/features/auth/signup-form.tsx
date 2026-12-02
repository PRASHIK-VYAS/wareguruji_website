'use client';

import { useState } from 'react';
import { useRouter } from '@/lib/i18n/routing';
import { Link } from '@/lib/i18n/routing';
import { Button } from '@/components/ui/button';
import { getApiClient } from '@/lib/api-client';
import { cn } from '@/lib/utils';
import { inputClass, labelClass } from '@/lib/ui-classes';

export function SignupForm({ embedded = false }: { embedded?: boolean }) {
  const router = useRouter();
  const [msg, setMsg] = useState('');
  const [roleGroup, setRoleGroup] = useState<'SCHOOL' | 'COMPANY' | 'VISITOR'>('VISITOR');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    try {
      const res = await getApiClient().post<{ user: any }>('/auth/signup', {
        name: fd.get('name'),
        mobile: fd.get('mobile'),
        email: fd.get('email') || '',
        password: fd.get('password'),
        roleGroup,
      });
      const roles = res.data.user?.roles || [];
      if (roles.some((r: any) => r.role === 'COMPANY_USER')) router.push('/company/profile');
      else if (roles.some((r: any) => ['SCHOOL_PRINCIPAL', 'SCHOOL_TEACHER'].includes(r.role)))
        router.push('/join');
      else router.push('/');
    } catch (err: any) {
      setMsg(err.message || 'Signup failed');
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className={cn('mx-auto max-w-md space-y-4', !embedded && 'rounded-xl border-border bg-white p-6 shadow-card')}
    >
      {!embedded ? <h1 className="font-heading text-2xl font-semibold tracking-tight">Sign up</h1> : null}
      <label className={labelClass}>I am registering as</label>
      <select
        value={roleGroup}
        onChange={(e) => setRoleGroup(e.target.value as typeof roleGroup)}
        className={inputClass}
      >
        <option value="VISITOR">Visitor / community</option>
        <option value="SCHOOL">School team</option>
        <option value="COMPANY">CSR company</option>
      </select>
      <input name="name" required placeholder="Full name" className={inputClass} />
      <input
        name="mobile"
        required
        pattern="[6-9][0-9]{9}"
        placeholder="Mobile"
        className={inputClass}
      />
      <input name="email" type="email" placeholder="Email (optional)" className={inputClass} />
      <input
        name="password"
        type="password"
        required
        minLength={6}
        placeholder="Password"
        className={inputClass}
      />
      <Button type="submit" variant="saffron" withArrow>
        Create account
      </Button>
      {msg ? <p className="text-sm text-rust-700">{msg}</p> : null}
      {!embedded ? (
        <p className="text-sm text-ink-600">
          Already have an account?{' '}
          <Link href="/login" className="font-semibold text-green-700">
            Login
          </Link>
        </p>
      ) : null}
    </form>
  );
}
