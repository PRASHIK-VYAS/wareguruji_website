export async function mockGet<T>(path: string): Promise<T> {
  if (path.startsWith('/stats/public')) {
    return {
      schoolsJoined: 12,
      districts: 6,
      studentsReached: 2400,
      teachersReached: 180,
      demoNote: 'mock',
    } as T;
  }
  if (path.startsWith('/partners')) {
    return [
      { slug: 'demo-csr-partner', name: 'Demo CSR Partner', logoUrl: '/images/partners/demo.svg', isDemo: true },
    ] as T;
  }
  if (path.startsWith('/news')) {
    return [
      {
        slug: 'jalindarnagar-skill-school',
        title: 'Jalindarnagar skill school',
        excerpt: 'Announced by Dr. Vijay Bhatkar',
        coverUrl: '/images/news/1.png',
        publishedAt: new Date().toISOString(),
      },
    ] as T;
  }
  if (path.startsWith('/schools')) {
    return [
      {
        id: '1',
        name: 'ZP Jalindarnagar (Demo)',
        slug: 'zp-jalindarnagar-demo',
        villageName: 'Jalindar Nagar',
        currentLevel: 4,
        district: { name: 'Pune' },
        lat: 18.7,
        lng: 74.2,
        isDemo: true,
      },
    ] as T;
  }
  if (path.startsWith('/videos')) {
    return [{ youtubeId: 'dQw4w9WgXcQ', title: 'Sample', playlist: 'public' }] as T;
  }
  if (path.startsWith('/gallery')) {
    return [] as T;
  }
  if (path.startsWith('/geography/districts')) {
    return [{ id: '1', code: 'PUNE', name: 'Pune', talukas: [{ id: 't1', code: 'T1', name: 'Shirur' }] }] as T;
  }
  return [] as T;
}
