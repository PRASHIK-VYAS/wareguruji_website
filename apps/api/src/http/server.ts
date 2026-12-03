import { config } from 'dotenv';
import { resolve } from 'path';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { PrismaClient } from '@prisma/client';
import { pickLocalized } from '@wareguruji/shared';

config({ path: resolve(process.cwd(), '.env') });
config({ path: resolve(process.cwd(), '../../.env') });

const prisma = new PrismaClient();
const app = express();
const port = Number(process.env.PORT || 4000);
const origins = (process.env.CORS_ORIGINS || 'http://localhost:3000').split(',').map((s) => s.trim());

app.use(cors({ origin: origins, credentials: true }));
app.use(express.json({ limit: '2mb' }));
app.use(cookieParser());

const api = express.Router();

function ok<T>(data: T) {
  return { data, error: null };
}
function langOf(q: express.Request) {
  return String(q.query.lang || 'mr');
}

api.get('/health', (_req, res) => res.json(ok({ status: 'ok' })));

api.get('/content/:pageKey', async (req, res) => {
  const page = await prisma.page.findUnique({
    where: { key: req.params.pageKey },
    include: { sections: { orderBy: { sortOrder: 'asc' } } },
  });
  if (!page) return res.status(404).json({ data: null, error: { message: 'Not found' } });
  res.json(ok(page));
});

api.get('/milestones', async (req, res) => {
  const lang = langOf(req);
  const rows = await prisma.milestone.findMany({ orderBy: { sortOrder: 'asc' } });
  res.json(
    ok(
      rows.map((m) => ({
        id: m.id,
        yearLabel: m.yearLabel,
        title: pickLocalized(m.title as any, lang as any),
        body: pickLocalized(m.body as any, lang as any),
        imageUrl: m.imageUrl,
        sortOrder: m.sortOrder,
      })),
    ),
  );
});

api.get('/innovations', async (req, res) => {
  const lang = langOf(req);
  const rows = await prisma.innovation.findMany({ orderBy: { sortOrder: 'asc' } });
  res.json(
    ok(
      rows.map((m) => ({
        id: m.id,
        slug: m.slug,
        title: pickLocalized(m.title as any, lang as any),
        body: pickLocalized(m.body as any, lang as any),
        coverUrl: m.coverUrl,
        sortOrder: m.sortOrder,
      })),
    ),
  );
});

api.get('/pillars', async (req, res) => {
  const lang = langOf(req);
  const rows = await prisma.pillar.findMany({ orderBy: { sortOrder: 'asc' } });
  res.json(
    ok(
      rows.map((p) => {
        const desc = p.description as any;
        return {
          id: p.id,
          key: p.key,
          name: pickLocalized(p.name as any, lang as any),
          description: pickLocalized(desc, lang as any),
          progressPercent: Number(desc?.progressPercent ?? 0),
        };
      }),
    ),
  );
});

api.get('/news', async (req, res) => {
  const lang = langOf(req);
  const rows = await prisma.newsPost.findMany({
    where: { deletedAt: null, publishedAt: { not: null } },
    orderBy: { publishedAt: 'desc' },
    take: 50,
  });
  res.json(
    ok(
      rows.map((n) => ({
        id: n.id,
        slug: n.slug,
        title: pickLocalized(n.title as any, lang as any),
        excerpt: pickLocalized(n.excerpt as any, lang as any),
        coverUrl: n.coverUrl,
        publishedAt: n.publishedAt,
      })),
    ),
  );
});

api.get('/news/:slug', async (req, res) => {
  const lang = langOf(req);
  const n = await prisma.newsPost.findUnique({ where: { slug: req.params.slug } });
  if (!n || n.deletedAt) return res.status(404).json({ data: null, error: { message: 'Not found' } });
  res.json(
    ok({
      id: n.id,
      slug: n.slug,
      title: pickLocalized(n.title as any, lang as any),
      excerpt: pickLocalized(n.excerpt as any, lang as any),
      body: pickLocalized(n.body as any, lang as any),
      coverUrl: n.coverUrl,
      publishedAt: n.publishedAt,
    }),
  );
});

api.get('/partners', async (req, res) => {
  const lang = langOf(req);
  const rows = await prisma.company.findMany({ where: { deletedAt: null } });
  res.json(
    ok(
      rows.map((c) => ({
        id: c.id,
        slug: c.slug,
        name: c.name,
        logoUrl: c.logoUrl,
        description: pickLocalized((c.description as any) || { mr: c.name }, lang as any),
      })),
    ),
  );
});

api.get('/gallery', async (req, res) => {
  const rows = await prisma.mediaAsset.findMany({
    where: {
      type: 'IMAGE',
      moderationStatus: 'APPROVED',
      consentConfirmed: true,
      ...(req.query.schoolId ? { schoolId: String(req.query.schoolId) } : {}),
      ...(req.query.theme ? { theme: String(req.query.theme) } : {}),
    },
    orderBy: { createdAt: 'desc' },
    take: 60,
  });
  res.json(ok(rows));
});

api.get('/videos', async (req, res) => {
  const lang = langOf(req);
  const rows = await prisma.videoLink.findMany({
    where: { teacherOnly: false },
    orderBy: { createdAt: 'desc' },
  });
  res.json(
    ok(
      rows.map((v) => ({
        id: v.id,
        youtubeId: v.youtubeId,
        title: pickLocalized(v.title as any, lang as any),
        playlist: v.playlist,
      })),
    ),
  );
});

api.get('/schools', async (req, res) => {
  const lang = langOf(req);
  const schools = await prisma.school.findMany({
    where: { deletedAt: null, status: { in: ['ACTIVE', 'PENDING'] } },
    include: { district: true, taluka: true },
    orderBy: { joinedAt: 'desc' },
  });
  res.json(
    ok(
      schools.map((s) => ({
        id: s.id,
        name: s.name,
        slug: s.slug,
        villageName: s.villageName,
        currentLevel: s.currentLevel,
        status: s.status,
        studentCount: s.studentCount,
        lat: s.lat,
        lng: s.lng,
        district: { id: s.district.id, name: pickLocalized(s.district.name as any, lang as any) },
        taluka: s.taluka ? { id: s.taluka.id, name: pickLocalized(s.taluka.name as any, lang as any) } : null,
      })),
    ),
  );
});

api.get('/campaigns', async (req, res) => {
  const lang = langOf(req);
  const rows = await prisma.campaign.findMany({ orderBy: { createdAt: 'desc' } });
  res.json(
    ok(
      rows.map((c) => ({
        id: c.id,
        slug: c.slug,
        title: pickLocalized(c.title as any, lang as any),
        goal: pickLocalized((c as any).goal || {}, lang as any),
      })),
    ),
  );
});

api.get('/events', async (req, res) => {
  const lang = langOf(req);
  const rows = await prisma.event.findMany({ orderBy: { startsAt: 'desc' }, take: 40 });
  res.json(
    ok(
      rows.map((e) => ({
        id: e.id,
        title: pickLocalized(e.title as any, lang as any),
        startsAt: e.startsAt,
      })),
    ),
  );
});

app.use('/api/v1', api);

app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ data: null, error: { message: 'Server error' } });
});

app.listen(port, '0.0.0.0', () => {
  console.log(`API listening on http://0.0.0.0:${port}`);
});
