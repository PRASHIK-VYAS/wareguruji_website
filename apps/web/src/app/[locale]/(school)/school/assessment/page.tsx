'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { getApiClient } from '@/lib/api-client';
import { PortalShell, schoolPortalLinks } from '@/components/layout/portal-shell';

export default function AssessmentPage() {
  const [questions, setQuestions] = useState<any[]>([]);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [result, setResult] = useState<any[]>([]);
  useEffect(() => {
    getApiClient().get('/assessments/questions').then((r) => setQuestions(r.data as any[])).catch(() => setQuestions([]));
    getApiClient().get('/me/assessments').then((r) => setResult(r.data as any[])).catch(() => undefined);
  }, []);

  async function submit() {
    const answers = Object.entries(scores).map(([questionId, score]) => ({ questionId, score }));
    const r = await getApiClient().post('/me/assessments', { round: 'AT_JOINING', answers });
    setResult(r.data as any[]);
  }

  const pillars = Array.from(new Set(questions.map((q) => q.pillarKey)));
  return (
    <PortalShell title="School" links={schoolPortalLinks}>
      <h1 className="font-heading text-4xl font-semibold tracking-tight">Self-assessment</h1>
      <div className="mt-8 space-y-4">
        {questions.map((q) => (
          <div key={q.id} className="rounded-xl border border-border bg-white p-4">
            <p className="text-xs uppercase tracking-[0.14em] text-ink-600">{q.pillarName}</p>
            <p className="mt-1 font-medium">{q.prompt}</p>
            <input
              type="range"
              min={1}
              max={5}
              value={scores[q.id] || 3}
              onChange={(e) => setScores((s) => ({ ...s, [q.id]: Number(e.target.value) }))}
              className="mt-3 w-full"
            />
          </div>
        ))}
      </div>
      <Button className="mt-6" variant="saffron" onClick={submit}>Save assessment</Button>
      {result.length ? (
        <div className="mt-10 space-y-3">
          <h2 className="font-heading text-2xl">Scores</h2>
          {pillars.map((p) => {
            const joining = result.find((r) => r.pillarKey === p && r.round === 'AT_JOINING');
            return (
              <div key={p}>
                <p className="text-sm">{p}</p>
                <div className="mt-1 h-3 rounded-full bg-track">
                  <div className="h-3 rounded-full bg-green-700" style={{ width: `${((joining?.average || 0) / 5) * 100}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      ) : null}
    </PortalShell>
  );
}