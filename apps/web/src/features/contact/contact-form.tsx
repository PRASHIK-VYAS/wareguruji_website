'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { getApiClient } from '@/lib/api-client';

export function ContactForm() {
  const [status, setStatus] = useState('');
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    try {
      await getApiClient().post('/contact', {
        name: fd.get('name'),
        mobile: fd.get('mobile'),
        email: fd.get('email') || undefined,
        message: fd.get('message'),
      });
      setStatus('Sent. Thank you.');
      e.currentTarget.reset();
    } catch {
      setStatus('Could not send — try WhatsApp +91 8668515224');
    }
  }
  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-xl border border-border bg-white p-6 shadow-card">
      <input name="name" required placeholder="Name" className="w-full rounded-xl border border-border px-4 py-3" />
      <input name="mobile" required pattern="[6-9][0-9]{9}" placeholder="Mobile" className="w-full rounded-xl border border-border px-4 py-3" />
      <input name="email" type="email" placeholder="Email" className="w-full rounded-xl border border-border px-4 py-3" />
      <textarea name="message" required rows={4} placeholder="Message" className="w-full rounded-xl border border-border px-4 py-3" />
      <Button type="submit" variant="saffron" withArrow>Send</Button>
      {status ? <p className="text-sm text-ink-600">{status}</p> : null}
    </form>
  );
}
