import { useEffect, useState } from 'react';
import { ArrowUpRight, BookOpen, NotebookText } from 'lucide-react';
import {
  ChapterSummary,
  MANGA_CHAPTERS,
  loadChapterSummaries,
} from '../data/mangaData';

export default function MangaSection() {
  const [summaries, setSummaries] = useState<Record<string, ChapterSummary> | null>(null);
  const [failedCovers, setFailedCovers] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let cancelled = false;
    loadChapterSummaries().then((data) => {
      if (!cancelled && data) {
        setSummaries(data);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      id="manga"
      className="border-b border-[#EAE3DC]/10 bg-[#0B0A0F] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 border-b border-[#EAE3DC]/12 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              className="font-display text-2xl font-semibold tracking-[0.03em] text-[#EAE3DC] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Manga Chapters
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#9C938C]">
              Select any chapter below to open the dedicated reader in a new tab with zoom and
              pan controls.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#9C938C]">
            <BookOpen className="h-4 w-4 text-[#D88C9A]" />
            <span className="font-mono tabular-nums text-[#EAE3DC]">16 Chapters</span>
          </div>
        </div>

        {/* 16-Chapter Grid: 2 cols mobile, 4 cols sm/desktop */}
        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
          {MANGA_CHAPTERS.map((chapter) => {
            const summary = summaries?.[chapter.id];
            const pageCount = summary?.count ?? chapter.pageCount;
            const coverUrl = summary ? summary.cover : chapter.cover ?? null;
            const hasPages = pageCount > 0;
            const showCover = Boolean(coverUrl) && !failedCovers[chapter.id];

            return (
              <a
                key={chapter.id}
                href={`?manga=${chapter.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative flex min-h-[148px] flex-col justify-between overflow-hidden border p-4 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D88C9A] ${
                  hasPages
                    ? 'border-[#D88C9A]/40 bg-[#111015] hover:border-[#D88C9A]'
                    : 'border-[#EAE3DC]/12 bg-[#111015] hover:border-[#D88C9A]/50 hover:bg-[#15141B]'
                }`}
              >
                {showCover && coverUrl && (
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                    <img
                      src={encodeURI(coverUrl)}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedCovers((prev) => ({ ...prev, [chapter.id]: true }))
                      }
                      className="h-full w-full object-cover object-top opacity-40 transition-all duration-300 ease-out group-hover:scale-105 group-hover:blur-[2px] group-hover:opacity-30"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09090C] via-[#09090C]/75 to-[#09090C]/45" />
                  </div>
                )}

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums ${
                      hasPages ? 'text-[#D88C9A]' : 'text-[#9C938C] group-hover:text-[#D88C9A]'
                    }`}
                  >
                    {chapter.code}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#9C938C] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D88C9A]" />
                </div>

                <div className="relative z-10 mt-3">
                  <h3 className="font-display text-sm font-semibold leading-snug text-[#EAE3DC] line-clamp-2 drop-shadow-xs">
                    {chapter.title}
                  </h3>
                  <div className="mt-2 flex items-center gap-1.5 text-[11px]">
                    <NotebookText className="h-3.5 w-3.5 shrink-0 text-[#9C938C] group-hover:text-[#D88C9A]" />
                    <span className={hasPages ? 'text-[#D88C9A]' : 'text-[#78706A]'}>
                      {hasPages ? `${pageCount} Pages` : 'Open Reader'}
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
