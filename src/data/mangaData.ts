export interface MangaChapter {
  id: string;
  code: string;
  shortNum: string;
  title: string;
  pageCount: number;
  cover?: string;
}

export interface ChapterSummary {
  count: number;
  cover: string | null;
}

export const MANGA_CHAPTERS: MangaChapter[] = [
  {
    id: 'ch-01',
    code: 'CH. 01',
    shortNum: '01',
    title: 'To You in 2016',
    pageCount: 49,
    cover: "/assets/manga/Ch1/Takopi's Original Sin - c001 (v01) - p000 .jpg",
  },
  {
    id: 'ch-02',
    code: 'CH. 02',
    shortNum: '02',
    title: 'Takopi’s Adventure',
    pageCount: 36,
    cover: "/assets/manga/Ch2/Takopi's Original Sin - c002 (v01) - p051 .png",
  },
  {
    id: 'ch-03',
    code: 'CH. 03',
    shortNum: '03',
    title: 'Takopi’s Salvation',
    pageCount: 34,
    cover: "/assets/manga/Ch3/Takopi's Original Sin - c003 (v01) - p087 .png",
  },
  {
    id: 'ch-04',
    code: 'CH. 04',
    shortNum: '04',
    title: 'Azuma-kun’s Salvation',
    pageCount: 29,
    cover: "/assets/manga/Ch4/Takopi's Original Sin - c004 (v01) - p121 .png",
  },
  {
    id: 'ch-05',
    code: 'CH. 05',
    shortNum: '05',
    title: 'Takopi’s Intervention',
    pageCount: 22,
    cover: "/assets/manga/Ch5/Takopi's Original Sin - c005 (v01) - p151 .png",
  },
  { id: 'ch-06', code: 'CH. 06', shortNum: '06', title: 'Takopi’s Advice', pageCount: 0 },
  { id: 'ch-07', code: 'CH. 07', shortNum: '07', title: 'Takopi’s Confession', pageCount: 0 },
  { id: 'ch-08', code: 'CH. 08', shortNum: '08', title: 'Shizuka-chan’s Salvation', pageCount: 0 },
  { id: 'ch-09', code: 'CH. 09', shortNum: '09', title: 'Everything’s Alright', pageCount: 0 },
  { id: 'ch-10', code: 'CH. 10', shortNum: '10', title: 'To You in 2016, Part 2', pageCount: 0 },
  { id: 'ch-11', code: 'CH. 11', shortNum: '11', title: 'To You in 2022', pageCount: 0 },
  { id: 'ch-12', code: 'CH. 12', shortNum: '12', title: 'Naoki’s Salvation', pageCount: 0 },
  { id: 'ch-13', code: 'CH. 13', shortNum: '13', title: 'Takopi’s Sin', pageCount: 0 },
  { id: 'ch-14', code: 'CH. 14', shortNum: '14', title: 'Takopi’s Wishes', pageCount: 0 },
  { id: 'ch-15', code: 'CH. 15', shortNum: '15', title: 'To You in 2016, Part 3', pageCount: 0 },
  { id: 'ch-16', code: 'CH. 16', shortNum: '16', title: 'To All of You in 2016', pageCount: 0 },
];

const CHAPTER_LOADERS: Record<string, () => Promise<{ default: string[] }>> = {
  'ch-01': () => import('./chapters/ch-01'),
  'ch-02': () => import('./chapters/ch-02'),
  'ch-03': () => import('./chapters/ch-03'),
  'ch-04': () => import('./chapters/ch-04'),
  'ch-05': () => import('./chapters/ch-05'),
};

async function fetchJsonIfAvailable<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, { cache: 'no-store' });
    const contentType = res.headers.get('content-type') || '';
    if (!res.ok || !contentType.includes('application/json')) {
      return null;
    }
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export async function loadChapterSummaries(): Promise<Record<string, ChapterSummary> | null> {
  const devSummary = await fetchJsonIfAvailable<Record<string, ChapterSummary>>(
    '/api/manga-summary'
  );
  if (devSummary) return devSummary;

  const staticSummary = await fetchJsonIfAvailable<Record<string, ChapterSummary>>(
    '/manga-manifest/summary.json'
  );
  return staticSummary;
}

export async function loadChapterPages(chapterId: string): Promise<string[]> {
  const devData = await fetchJsonIfAvailable<{ pages?: string[] }>(`/api/manga/${chapterId}`);
  if (devData && Array.isArray(devData.pages)) {
    return devData.pages;
  }

  const staticData = await fetchJsonIfAvailable<{ pages?: string[] }>(
    `/manga-manifest/${chapterId}.json`
  );
  if (staticData && Array.isArray(staticData.pages)) {
    return staticData.pages;
  }

  const loader = CHAPTER_LOADERS[chapterId];
  if (!loader) return [];
  const mod = await loader();
  return mod.default;
}
