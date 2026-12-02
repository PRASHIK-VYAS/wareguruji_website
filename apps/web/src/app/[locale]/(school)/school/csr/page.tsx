'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { getApiClient } from '@/lib/api-client';
import { PortalShell, schoolPortalLinks } from '@/components/layout/portal-shell';

export default function SchoolCsrPage() {
  const [needs, setNeeds] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  useEffect(() => {
    getApiClient().get('/me/csr/needs').then((r) => setNeeds(r.data as any[])).catch(() => undefined);
    getApiClient().get('/me/csr/projects').then((r) => setProjects(r.data as any[])).catch(() => undefined);
  }, []);
  async function addNeed() {
    await getApiClient().post('/me/csr/needs', {
      category: 'campus',
      description: { mr: 'परिसर दुरुस्ती', en: 'Campus repair', hi: 'परिसर मरम्मत' },
      estimateInr: 50000,
    });
    const r = await getApiClient().get('/me/csr/needs');
    setNeeds(r.data as any[]);
  }
  return (
    <PortalShell title="School" links={schoolPortalLinks}>
      <h1 className="font-heading text-4xl font-semibold tracking-tight">CSR needs & projects</h1>
      <Button className="mt-6" onClick={addNeed}>Add sample need</Button>
      <h2 className="mt-8 font-heading text-2xl">Needs</h2>
      <ul className="mt-3 space-y-2">{needs.map((n) => <li key={n.id} className="rounded-xl border border-border bg-white shadow-card p-4">{n.category} · ₹{n.estimateInr} · {n.status}</li>)}</ul>
      <h2 className="mt-8 font-heading text-2xl">Projects</h2>
      <ul className="mt-3 space-y-2">{projects.map((p) => <li key={p.id} className="rounded-xl border border-border bg-white shadow-card p-4">{p.title} · {p.currentStage}</li>)}</ul>
    </PortalShell>
  );
}