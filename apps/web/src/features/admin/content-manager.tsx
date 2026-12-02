'use client';

import { useCallback, useEffect, useState } from 'react';
import { AdminShell } from '@/features/admin/admin-shell';
import { getApiClient } from '@/lib/api-client';
import { Button } from '@/components/ui/button';

type Tab =
  | 'pages'
  | 'news'
  | 'videos'
  | 'gallery'
  | 'partners'
  | 'milestones'
  | 'innovations'
  | 'pillars';

const TABS: Array<{ id: Tab; label: string }> = [
  { id: 'pages', label: 'Pages' },
  { id: 'news', label: 'News' },
  { id: 'videos', label: 'Videos' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'partners', label: 'Partners' },
  { id: 'milestones', label: 'Milestones' },
  { id: 'innovations', label: 'Innovations' },
  { id: 'pillars', label: 'Pillars' },
];

const emptyL = { mr: '', en: '', hi: '' };

function LFields({
  label,
  value,
  onChange,
  rows = 2,
}: {
  label: string;
  value: { mr: string; en: string; hi: string };
  onChange: (v: { mr: string; en: string; hi: string }) => void;
  rows?: number;
}) {
  return (
    <fieldset className="space-y-2 rounded-xl border border-border p-3">
      <legend className="px-1 text-xs font-semibold uppercase tracking-wide text-green-700">{label}</legend>
      {(['mr', 'en', 'hi'] as const).map((lang) => (
        <div key={lang}>
          <label className="text-xs text-ink-600">{lang.toUpperCase()}</label>
          <textarea
            rows={rows}
            className="mt-1 w-full rounded-lg border border-border bg-cream-50 px-3 py-2 text-sm text-ink-900"
            value={value[lang] || ''}
            onChange={(e) => onChange({ ...value, [lang]: e.target.value })}
          />
        </div>
      ))}
    </fieldset>
  );
}

function toL(v: any): { mr: string; en: string; hi: string } {
  if (!v) return { ...emptyL };
  if (typeof v === 'string') return { mr: v, en: v, hi: v };
  return { mr: v.mr || '', en: v.en || '', hi: v.hi || '' };
}

export function ContentManager() {
  const [tab, setTab] = useState<Tab>('pages');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const api = getApiClient('en');

  const [pages, setPages] = useState<any[]>([]);
  const [pageKey, setPageKey] = useState('home');
  const [sectionKey, setSectionKey] = useState('');
  const [blocksJson, setBlocksJson] = useState('{}');

  const [news, setNews] = useState<any[]>([]);
  const [newsForm, setNewsForm] = useState({
    id: '',
    slug: '',
    title: { ...emptyL },
    excerpt: { ...emptyL },
    body: { ...emptyL },
    coverUrl: '',
    published: true,
  });

  const [videos, setVideos] = useState<any[]>([]);
  const [videoForm, setVideoForm] = useState({
    id: '',
    youtubeId: '',
    title: { ...emptyL },
    playlist: 'public',
    teacherOnly: false,
  });

  const [gallery, setGallery] = useState<any[]>([]);
  const [galleryUrl, setGalleryUrl] = useState('');
  const [galleryTheme, setGalleryTheme] = useState('campus');

  const [partners, setPartners] = useState<any[]>([]);
  const [partnerForm, setPartnerForm] = useState({
    id: '',
    name: '',
    slug: '',
    logoUrl: '',
    description: { ...emptyL },
  });

  const [milestones, setMilestones] = useState<any[]>([]);
  const [milestoneForm, setMilestoneForm] = useState({
    id: '',
    yearLabel: '',
    title: { ...emptyL },
    body: { ...emptyL },
    imageUrl: '',
    sortOrder: 0,
  });

  const [innovations, setInnovations] = useState<any[]>([]);
  const [innovationForm, setInnovationForm] = useState({
    id: '',
    slug: '',
    title: { ...emptyL },
    body: { ...emptyL },
    coverUrl: '',
    sortOrder: 0,
  });

  const [pillars, setPillars] = useState<any[]>([]);

  const flash = (m: string) => {
    setMsg(m);
    setTimeout(() => setMsg(''), 4000);
  };

  const load = useCallback(async () => {
    try {
      const [p, n, v, g, pr, m, inn, pil] = await Promise.all([
        api.get<any[]>('/admin/content'),
        api.get<any[]>('/admin/news'),
        api.get<any[]>('/videos'),
        api.get<any[]>('/admin/gallery'),
        api.get<any[]>('/partners'),
        api.get<any[]>('/milestones?lang=en'),
        api.get<any[]>('/innovations?lang=en'),
        api.get<any[]>('/pillars?lang=en'),
      ]);
      setPages(p.data || []);
      setNews(n.data || []);
      setVideos(v.data || []);
      setGallery(g.data || []);
      setPartners(pr.data || []);
      setMilestones(m.data || []);
      setInnovations(inn.data || []);
      setPillars(pil.data || []);
      if (!sectionKey && p.data?.[0]?.sections?.[0]) {
        const first = p.data.find((x: any) => x.key === 'home') || p.data[0];
        setPageKey(first.key);
        setSectionKey(first.sections[0].key);
        setBlocksJson(JSON.stringify(first.sections[0].blocks || {}, null, 2));
      }
    } catch (e: any) {
      flash(e.message || 'Failed to load — login as admin');
    }
  }, [api, sectionKey]);

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const page = pages.find((p) => p.key === pageKey);
    const section = page?.sections?.find((s: any) => s.key === sectionKey);
    if (section) setBlocksJson(JSON.stringify(section.blocks || {}, null, 2));
  }, [pageKey, sectionKey, pages]);

  async function savePageSection() {
    setBusy(true);
    try {
      const blocks = JSON.parse(blocksJson);
      await api.put(`/admin/content/${pageKey}/${sectionKey}`, { blocks });
      flash('Section saved');
      await load();
    } catch (e: any) {
      flash(e.message || 'Save failed');
    } finally {
      setBusy(false);
    }
  }

  async function saveNews() {
    setBusy(true);
    try {
      await api.post('/admin/news', {
        id: newsForm.id || undefined,
        slug: newsForm.slug || undefined,
        title: newsForm.title,
        excerpt: newsForm.excerpt,
        body: newsForm.body,
        coverUrl: newsForm.coverUrl || undefined,
        published: newsForm.published,
      });
      setNewsForm({
        id: '',
        slug: '',
        title: { ...emptyL },
        excerpt: { ...emptyL },
        body: { ...emptyL },
        coverUrl: '',
        published: true,
      });
      flash('News saved');
      await load();
    } catch (e: any) {
      flash(e.message || 'News save failed');
    } finally {
      setBusy(false);
    }
  }

  async function saveVideo() {
    setBusy(true);
    try {
      await api.post('/admin/videos', {
        id: videoForm.id || undefined,
        youtubeId: videoForm.youtubeId,
        title: videoForm.title,
        playlist: videoForm.playlist,
        teacherOnly: videoForm.teacherOnly,
      });
      setVideoForm({ id: '', youtubeId: '', title: { ...emptyL }, playlist: 'public', teacherOnly: false });
      flash('Video saved');
      await load();
    } catch (e: any) {
      flash(e.message || 'Video save failed');
    } finally {
      setBusy(false);
    }
  }

  async function addGallery() {
    setBusy(true);
    try {
      await api.post('/admin/gallery/from-url', {
        url: galleryUrl,
        theme: galleryTheme,
        title: { mr: galleryTheme, en: galleryTheme, hi: galleryTheme },
      });
      setGalleryUrl('');
      flash('Gallery image added');
      await load();
    } catch (e: any) {
      flash(e.message || 'Gallery add failed');
    } finally {
      setBusy(false);
    }
  }

  async function moderate(id: string, status: 'APPROVED' | 'REJECTED') {
    await api.patch(`/admin/gallery/${id}/moderate`, { status });
    flash(`Marked ${status}`);
    await load();
  }

  async function savePartner() {
    setBusy(true);
    try {
      await api.post('/admin/partners', {
        id: partnerForm.id || undefined,
        name: partnerForm.name,
        slug: partnerForm.slug || undefined,
        logoUrl: partnerForm.logoUrl || undefined,
        description: partnerForm.description,
      });
      setPartnerForm({ id: '', name: '', slug: '', logoUrl: '', description: { ...emptyL } });
      flash('Partner saved');
      await load();
    } catch (e: any) {
      flash(e.message || 'Partner save failed');
    } finally {
      setBusy(false);
    }
  }

  async function saveMilestone() {
    setBusy(true);
    try {
      await api.post('/admin/milestones', {
        id: milestoneForm.id || undefined,
        yearLabel: milestoneForm.yearLabel,
        title: milestoneForm.title,
        body: milestoneForm.body,
        imageUrl: milestoneForm.imageUrl || undefined,
        sortOrder: Number(milestoneForm.sortOrder) || 0,
      });
      setMilestoneForm({
        id: '',
        yearLabel: '',
        title: { ...emptyL },
        body: { ...emptyL },
        imageUrl: '',
        sortOrder: 0,
      });
      flash('Milestone saved');
      await load();
    } catch (e: any) {
      flash(e.message || 'Milestone save failed');
    } finally {
      setBusy(false);
    }
  }

  async function saveInnovation() {
    setBusy(true);
    try {
      await api.post('/admin/innovations', {
        id: innovationForm.id || undefined,
        slug: innovationForm.slug,
        title: innovationForm.title,
        body: innovationForm.body,
        coverUrl: innovationForm.coverUrl || undefined,
        sortOrder: Number(innovationForm.sortOrder) || 0,
      });
      setInnovationForm({
        id: '',
        slug: '',
        title: { ...emptyL },
        body: { ...emptyL },
        coverUrl: '',
        sortOrder: 0,
      });
      flash('Innovation saved');
      await load();
    } catch (e: any) {
      flash(e.message || 'Innovation save failed');
    } finally {
      setBusy(false);
    }
  }

  async function savePillar(p: any) {
    setBusy(true);
    try {
      await api.put(`/admin/pillars/${p.key}`, {
        name: p.nameJson || p.name,
        description: {
          ...toL(p.descriptionJson || p.description),
          progressPercent: Number(p.progressPercent) || 0,
        },
        progressPercent: Number(p.progressPercent) || 0,
      });
      flash(`Pillar ${p.key} saved`);
      await load();
    } catch (e: any) {
      flash(e.message || 'Pillar save failed');
    } finally {
      setBusy(false);
    }
  }

  const currentPage = pages.find((p) => p.key === pageKey);

  return (
    <AdminShell>
      <div className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="font-heading text-2xl font-semibold tracking-tight">Content manager</h1>
            <p className="mt-1 text-sm text-ink-600">Edit public viewer copy, media, partners, and news (mr / en / hi).</p>
          </div>
          <Button type="button" variant="outline" onClick={() => load()} disabled={busy}>
            Refresh
          </Button>
        </div>
        {msg ? <p className="rounded-lg bg-saffron-500/20 px-3 py-2 text-sm text-green-700">{msg}</p> : null}

        <div className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-pill px-3 py-1.5 text-sm font-semibold ${
                tab === t.id ? 'bg-ink-900 text-white' : 'bg-cream-100/70 text-ink-600 hover:text-ink-900'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'pages' ? (
          <div className="space-y-4">
            <div className="grid gap-3 md:grid-cols-2">
              <label className="block text-sm">
                Page
                <select
                  className="mt-1 w-full rounded-lg border border-border bg-cream-50 px-3 py-2"
                  value={pageKey}
                  onChange={(e) => {
                    setPageKey(e.target.value);
                    const p = pages.find((x) => x.key === e.target.value);
                    setSectionKey(p?.sections?.[0]?.key || '');
                  }}
                >
                  {pages.map((p) => (
                    <option key={p.key} value={p.key}>
                      {p.key}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-sm">
                Section
                <select
                  className="mt-1 w-full rounded-lg border border-border bg-cream-50 px-3 py-2"
                  value={sectionKey}
                  onChange={(e) => setSectionKey(e.target.value)}
                >
                  {(currentPage?.sections || []).map((s: any) => (
                    <option key={s.key} value={s.key}>
                      {s.key}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <textarea
              className="min-h-[320px] w-full rounded-xl border border-border bg-cream-50 p-4 font-mono text-xs text-ink-900"
              value={blocksJson}
              onChange={(e) => setBlocksJson(e.target.value)}
            />
            <Button type="button" variant="saffron" onClick={savePageSection} disabled={busy}>
              Save section
            </Button>
          </div>
        ) : null}

        {tab === 'news' ? (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-3">
              <input
                placeholder="Slug (optional)"
                className="w-full rounded-lg border border-border bg-cream-50 px-3 py-2"
                value={newsForm.slug}
                onChange={(e) => setNewsForm({ ...newsForm, slug: e.target.value })}
              />
              <input
                placeholder="Cover URL"
                className="w-full rounded-lg border border-border bg-cream-50 px-3 py-2"
                value={newsForm.coverUrl}
                onChange={(e) => setNewsForm({ ...newsForm, coverUrl: e.target.value })}
              />
              <LFields label="Title" value={newsForm.title} onChange={(title) => setNewsForm({ ...newsForm, title })} rows={1} />
              <LFields label="Excerpt" value={newsForm.excerpt} onChange={(excerpt) => setNewsForm({ ...newsForm, excerpt })} />
              <LFields label="Body" value={newsForm.body} onChange={(body) => setNewsForm({ ...newsForm, body })} rows={5} />
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={newsForm.published}
                  onChange={(e) => setNewsForm({ ...newsForm, published: e.target.checked })}
                />
                Published
              </label>
              <Button type="button" variant="saffron" onClick={saveNews} disabled={busy}>
                {newsForm.id ? 'Update news' : 'Create news'}
              </Button>
            </div>
            <ul className="max-h-[560px] space-y-2 overflow-y-auto">
              {news.map((n) => (
                <li key={n.id} className="rounded-xl border border-white/10 p-3 text-sm">
                  <p className="font-semibold">{toL(n.title).en || n.slug}</p>
                  <p className="text-xs text-ink-600">{n.slug}</p>
                  <div className="mt-2 flex gap-2">
                    <button
                      type="button"
                      className="text-xs text-green-700"
                      onClick={() =>
                        setNewsForm({
                          id: n.id,
                          slug: n.slug,
                          title: toL(n.title),
                          excerpt: toL(n.excerpt),
                          body: toL(n.body),
                          coverUrl: n.coverUrl || '',
                          published: Boolean(n.publishedAt),
                        })
                      }
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="text-xs text-red-300"
                      onClick={async () => {
                        await api.delete(`/admin/news/${n.id}`);
                        flash('Deleted');
                        load();
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {tab === 'videos' ? (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-3">
              <input
                placeholder="YouTube ID"
                className="w-full rounded-lg border border-border bg-cream-50 px-3 py-2"
                value={videoForm.youtubeId}
                onChange={(e) => setVideoForm({ ...videoForm, youtubeId: e.target.value })}
              />
              <input
                placeholder="Playlist"
                className="w-full rounded-lg border border-border bg-cream-50 px-3 py-2"
                value={videoForm.playlist}
                onChange={(e) => setVideoForm({ ...videoForm, playlist: e.target.value })}
              />
              <LFields label="Title" value={videoForm.title} onChange={(title) => setVideoForm({ ...videoForm, title })} rows={1} />
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={videoForm.teacherOnly}
                  onChange={(e) => setVideoForm({ ...videoForm, teacherOnly: e.target.checked })}
                />
                Teacher only
              </label>
              <Button type="button" variant="saffron" onClick={saveVideo} disabled={busy}>
                Save video
              </Button>
            </div>
            <ul className="space-y-2">
              {videos.map((v) => (
                <li key={v.id} className="rounded-xl border border-white/10 p-3 text-sm">
                  <p className="font-semibold">{v.title}</p>
                  <p className="text-xs text-ink-600">{v.youtubeId}</p>
                  <div className="mt-2 flex gap-2">
                    <button
                      type="button"
                      className="text-xs text-green-700"
                      onClick={() =>
                        setVideoForm({
                          id: v.id,
                          youtubeId: v.youtubeId,
                          title: toL(v.titleJson || v.title),
                          playlist: v.playlist || 'public',
                          teacherOnly: Boolean(v.teacherOnly),
                        })
                      }
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="text-xs text-red-300"
                      onClick={async () => {
                        await api.delete(`/admin/videos/${v.id}`);
                        flash('Deleted');
                        load();
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {tab === 'gallery' ? (
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <input
                placeholder="Image URL"
                className="min-w-[240px] flex-1 rounded-lg border border-border bg-cream-50 px-3 py-2"
                value={galleryUrl}
                onChange={(e) => setGalleryUrl(e.target.value)}
              />
              <input
                placeholder="Theme"
                className="w-40 rounded-lg border border-border bg-cream-50 px-3 py-2"
                value={galleryTheme}
                onChange={(e) => setGalleryTheme(e.target.value)}
              />
              <Button type="button" variant="saffron" onClick={addGallery} disabled={busy || !galleryUrl}>
                Add image
              </Button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((g) => (
                <div key={g.id} className="rounded-xl border border-white/10 p-3 text-sm">
                  <img src={g.url} alt="" className="mb-2 h-28 w-full rounded-lg object-cover" />
                  <p className="text-xs">{g.moderationStatus} · {g.theme || '—'}</p>
                  <div className="mt-2 flex gap-2">
                    <button type="button" className="text-xs text-green-700" onClick={() => moderate(g.id, 'APPROVED')}>
                      Approve
                    </button>
                    <button type="button" className="text-xs text-red-300" onClick={() => moderate(g.id, 'REJECTED')}>
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {tab === 'partners' ? (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-3">
              <input
                placeholder="Name"
                className="w-full rounded-lg border border-border bg-cream-50 px-3 py-2"
                value={partnerForm.name}
                onChange={(e) => setPartnerForm({ ...partnerForm, name: e.target.value })}
              />
              <input
                placeholder="Slug"
                className="w-full rounded-lg border border-border bg-cream-50 px-3 py-2"
                value={partnerForm.slug}
                onChange={(e) => setPartnerForm({ ...partnerForm, slug: e.target.value })}
              />
              <input
                placeholder="Logo URL"
                className="w-full rounded-lg border border-border bg-cream-50 px-3 py-2"
                value={partnerForm.logoUrl}
                onChange={(e) => setPartnerForm({ ...partnerForm, logoUrl: e.target.value })}
              />
              <LFields
                label="Description"
                value={partnerForm.description}
                onChange={(description) => setPartnerForm({ ...partnerForm, description })}
              />
              <Button type="button" variant="saffron" onClick={savePartner} disabled={busy}>
                Save partner
              </Button>
            </div>
            <ul className="space-y-2">
              {partners.map((p) => (
                <li key={p.id || p.slug} className="rounded-xl border border-white/10 p-3 text-sm">
                  <p className="font-semibold">{p.name}</p>
                  <p className="text-xs text-ink-600">{p.slug}</p>
                  <button
                    type="button"
                    className="mt-2 text-xs text-green-700"
                    onClick={() =>
                      setPartnerForm({
                        id: p.id || '',
                        name: p.name,
                        slug: p.slug,
                        logoUrl: p.logoUrl || '',
                        description: toL(p.description),
                      })
                    }
                  >
                    Edit
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {tab === 'milestones' ? (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-3">
              <input
                placeholder="Year label"
                className="w-full rounded-lg border border-border bg-cream-50 px-3 py-2"
                value={milestoneForm.yearLabel}
                onChange={(e) => setMilestoneForm({ ...milestoneForm, yearLabel: e.target.value })}
              />
              <input
                placeholder="Image URL"
                className="w-full rounded-lg border border-border bg-cream-50 px-3 py-2"
                value={milestoneForm.imageUrl}
                onChange={(e) => setMilestoneForm({ ...milestoneForm, imageUrl: e.target.value })}
              />
              <input
                type="number"
                placeholder="Sort"
                className="w-full rounded-lg border border-border bg-cream-50 px-3 py-2"
                value={milestoneForm.sortOrder}
                onChange={(e) => setMilestoneForm({ ...milestoneForm, sortOrder: Number(e.target.value) })}
              />
              <LFields label="Title" value={milestoneForm.title} onChange={(title) => setMilestoneForm({ ...milestoneForm, title })} rows={1} />
              <LFields label="Body" value={milestoneForm.body} onChange={(body) => setMilestoneForm({ ...milestoneForm, body })} />
              <Button type="button" variant="saffron" onClick={saveMilestone} disabled={busy}>
                Save milestone
              </Button>
            </div>
            <ul className="space-y-2">
              {milestones.map((m) => (
                <li key={m.id} className="rounded-xl border border-white/10 p-3 text-sm">
                  <p className="text-xs text-green-700">{m.yearLabel}</p>
                  <p className="font-semibold">{m.title}</p>
                  <button
                    type="button"
                    className="mt-2 text-xs text-green-700"
                    onClick={() =>
                      setMilestoneForm({
                        id: m.id,
                        yearLabel: m.yearLabel,
                        title: toL(m.titleJson || m.title),
                        body: toL(m.bodyJson || m.body),
                        imageUrl: m.imageUrl || '',
                        sortOrder: m.sortOrder || 0,
                      })
                    }
                  >
                    Edit
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {tab === 'innovations' ? (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-3">
              <input
                placeholder="Slug"
                className="w-full rounded-lg border border-border bg-cream-50 px-3 py-2"
                value={innovationForm.slug}
                onChange={(e) => setInnovationForm({ ...innovationForm, slug: e.target.value })}
              />
              <input
                placeholder="Cover URL"
                className="w-full rounded-lg border border-border bg-cream-50 px-3 py-2"
                value={innovationForm.coverUrl}
                onChange={(e) => setInnovationForm({ ...innovationForm, coverUrl: e.target.value })}
              />
              <LFields label="Title" value={innovationForm.title} onChange={(title) => setInnovationForm({ ...innovationForm, title })} rows={1} />
              <LFields label="Body" value={innovationForm.body} onChange={(body) => setInnovationForm({ ...innovationForm, body })} />
              <Button type="button" variant="saffron" onClick={saveInnovation} disabled={busy}>
                Save innovation
              </Button>
            </div>
            <ul className="max-h-[560px] space-y-2 overflow-y-auto">
              {innovations.map((m) => (
                <li key={m.id} className="rounded-xl border border-white/10 p-3 text-sm">
                  <p className="font-semibold">{m.title}</p>
                  <p className="text-xs text-ink-600">{m.slug}</p>
                  <button
                    type="button"
                    className="mt-2 text-xs text-green-700"
                    onClick={() =>
                      setInnovationForm({
                        id: m.id,
                        slug: m.slug,
                        title: toL(m.titleJson || m.title),
                        body: toL(m.bodyJson || m.body),
                        coverUrl: m.coverUrl || '',
                        sortOrder: m.sortOrder || 0,
                      })
                    }
                  >
                    Edit
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {tab === 'pillars' ? (
          <div className="space-y-4">
            {pillars.map((p, idx) => (
              <div key={p.key} className="rounded-xl border border-white/10 p-4">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <p className="font-heading text-xl">{p.name}</p>
                  <label className="text-sm">
                    Progress %
                    <input
                      type="number"
                      min={0}
                      max={100}
                      className="ml-2 w-20 rounded-lg border border-border bg-cream-50 px-2 py-1"
                      value={p.progressPercent ?? 0}
                      onChange={(e) => {
                        const next = [...pillars];
                        next[idx] = { ...p, progressPercent: Number(e.target.value) };
                        setPillars(next);
                      }}
                    />
                  </label>
                </div>
                <LFields
                  label="Name"
                  value={toL(p.nameJson || p.name)}
                  onChange={(name) => {
                    const next = [...pillars];
                    next[idx] = { ...p, nameJson: name };
                    setPillars(next);
                  }}
                  rows={1}
                />
                <div className="mt-3">
                  <LFields
                    label="Description"
                    value={toL(p.descriptionJson || p.description)}
                    onChange={(description) => {
                      const next = [...pillars];
                      next[idx] = { ...p, descriptionJson: description };
                      setPillars(next);
                    }}
                  />
                </div>
                <Button type="button" className="mt-3" variant="saffron" onClick={() => savePillar(pillars[idx])} disabled={busy}>
                  Save pillar
                </Button>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </AdminShell>
  );
}
