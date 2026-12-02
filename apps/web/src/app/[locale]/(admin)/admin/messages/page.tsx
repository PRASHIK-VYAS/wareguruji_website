'use client';
import { useState } from 'react';
import { AdminShell } from '@/features/admin/admin-shell';
import { Button } from '@/components/ui/button';
import { getApiClient } from '@/lib/api-client';
export default function Page() {
  const [msg, setMsg] = useState('');
  async function send() {
    await getApiClient().post('/admin/notifications', {
      template: 'BROADCAST',
      channel: 'WHATSAPP',
      audience: { type: 'all' },
      content: { mr: 'सूचना', en: 'Notice', hi: 'सूचना' },
    });
    setMsg('Queued');
  }
  return <AdminShell><h1 className="font-heading text-2xl font-semibold tracking-tight">Messages</h1><Button className="mt-6" onClick={send}>Send test broadcast</Button>{msg ? <p className="mt-3">{msg}</p> : null}</AdminShell>;
}
