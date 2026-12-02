'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import confetti from 'canvas-confetti';
import { Button } from '@/components/ui/button';
import { SampleTag } from '@/components/ui/sample-tag';
import { getApiClient } from '@/lib/api-client';
import { speak } from '@/lib/tts';
import { useLocale } from 'next-intl';
import { PortalShell, schoolPortalLinks } from '@/components/layout/portal-shell';

export default function LevelPage() {
  const params = useParams();
  const level = Number(params.level);
  const locale = useLocale() as 'mr' | 'en' | 'hi';
  const [data, setData] = useState<any>(null);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    getApiClient(locale).get(`/levels/${level}`).then((r) => setData(r.data)).catch(() => setData(null));
  }, [level, locale]);

  async function complete(taskId: string) {
    await getApiClient().post(`/tasks/${taskId}/complete`, { payload: {} });
    const r = await getApiClient(locale).get(`/levels/${level}`);
    setData(r.data);
  }

  async function submit() {
    try {
      await getApiClient().post(`/levels/${level}/submit`, { answers: {}, uploadKeys: [] });
      setMsg('Submitted for review');
      confetti({ particleCount: 80, spread: 70, origin: { y: 0.7 } });
    } catch (e: any) {
      setMsg(e.message || 'Submit failed');
    }
  }

  const weeks = data?.weeks || [];
  return (
    <PortalShell title="School" links={schoolPortalLinks}>
      <p className="text-sm text-ink-600">{data?.level?.name || `Level ${level}`}</p>
      <h1 className="font-heading text-2xl font-semibold tracking-tight">Level {level}</h1>
      <p className="mt-2 text-ink-600">
        {data ? `${data.tasksDone} of ${data.tasksTotal} tasks done` : ''}
      </p>
      <div className="mt-8 space-y-6">
        {weeks.map((w: any) => (
          <div key={w.weekNo}>
            <h2 className="font-heading text-lg font-semibold">Week {w.weekNo}</h2>
            <div className="mt-3 space-y-3">
              {w.tasks.map((task: any) => (
                <article key={task.id} className="rounded-xl border border-border bg-white p-4">
                  <div className="flex items-center gap-2">
                    <span className="rounded-pill bg-green-100 px-2 py-0.5 text-[10px] font-semibold uppercase text-green-700">
                      {task.pillar}
                    </span>
                    {task.isSample ? <SampleTag label="Sample" /> : null}
                  </div>
                  <h3 className="mt-2 font-semibold">{task.title}</h3>
                  <p className="mt-1 text-sm text-ink-600">{task.body}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button type="button" variant="outline" onClick={() => speak(`${task.title}. ${task.body}`, locale)}>
                      Listen
                    </Button>
                    {!task.completed ? (
                      <Button type="button" variant="primary" onClick={() => complete(task.id)}>
                        Mark done
                      </Button>
                    ) : (
                      <span className="text-sm font-semibold text-green-700">Done</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-10">
        <Button type="button" variant="saffron" withArrow onClick={submit}>
          Submit level for review
        </Button>
        {msg ? <p className="mt-3 text-sm">{msg}</p> : null}
      </div>
    </PortalShell>
  );
}