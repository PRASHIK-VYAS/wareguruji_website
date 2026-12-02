'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter, useSearchParams } from 'next/navigation';
import { Link } from '@/lib/i18n/routing';
import { Button } from '@/components/ui/button';
import { getApiClient } from '@/lib/api-client';
import { cn } from '@/lib/utils';
import { inputClass, labelClass } from '@/lib/ui-classes';

const ROLE_OPTIONS = [
  { value: 'ADMIN', label: 'Admin / Raytechi team' },
  { value: 'SCHOOL', label: 'School (principal / teacher)' },
  { value: 'COMPANY', label: 'CSR company' },
  { value: 'VISITOR', label: 'Visitor' },
] as const;

export function LoginForm({ embedded = false }: { embedded?: boolean }) {
  const t = useTranslations('auth');
  const router = useRouter();
  const search = useSearchParams();
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [roleGroup, setRoleGroup] = useState<(typeof ROLE_OPTIONS)[number]['value']>('ADMIN');
  const [msg, setMsg] = useState('');

  function redirectForRoles(roles: Array<{ role: string }>) {
    const returnUrl = search.get('returnUrl');
    if (returnUrl) {
      router.push(returnUrl);
      return;
    }
    if (roles.some((r) => ['SUPER_ADMIN', 'DISTRICT_COORDINATOR', 'CONTENT_EDITOR'].includes(r.role))) {
      router.push('/admin/dashboard');
      return;
    }
    if (roles.some((r) => r.role === 'COMPANY_USER')) {
      router.push('/company/projects');
      return;
    }
    if (roles.some((r) => ['SCHOOL_PRINCIPAL', 'SCHOOL_TEACHER'].includes(r.role))) {
      router.push('/school/dashboard');
      return;
    }
    router.push('/');
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMsg('');
    try {
      const res = await getApiClient().post<{ user: any }>('/auth/password/login', {
        mobile,
        password,
        roleGroup,
      });
      redirectForRoles(res.data.user?.roles || []);
    } catch (err: any) {
      setMsg(err.message || 'Login failed');
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className={cn('mx-auto max-w-md space-y-4', !embedded && 'rounded-xl border-border bg-white p-6 shadow-card')}
    >
      {!embedded ? <h1 className="font-heading text-2xl font-semibold tracking-tight">{t('loginTitle')}</h1> : null}
      <p className="text-sm text-ink-600">Use role + password. Demo password: Ware@1234</p>

      <label className={labelClass}>Login as</label>
      <select
        value={roleGroup}
        onChange={(e) => setRoleGroup(e.target.value as typeof roleGroup)}
        className={inputClass}
      >
        {ROLE_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>

      <label className={labelClass}>{t('mobile')}</label>
      <input
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
        className={inputClass}
        placeholder="9999999999"
        inputMode="numeric"
        required
      />

      <label className={labelClass}>Password</label>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className={inputClass}
        required
      />

      <Button type="submit" variant="saffron" withArrow>
        Login
      </Button>
      {msg ? <p className="text-sm text-rust-700">{msg}</p> : null}
      {!embedded ? (
        <p className="text-sm text-ink-600">
          New here?{' '}
          <Link href="/login?mode=register" className="font-semibold text-green-700">
            Register
          </Link>
        </p>
      ) : null}
    </form>
  );
}
