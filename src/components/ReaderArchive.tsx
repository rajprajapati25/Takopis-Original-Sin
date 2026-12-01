import { FormEvent, useEffect, useMemo, useState } from 'react';
import { BookOpen, Feather, Quote, X } from 'lucide-react';
import { DEFAULT_REFLECTIONS, ReaderReflection } from '../data/archiveData';

const STORAGE_KEY = 'takopi_archive_reflections_v1';

type ArchiveFilter = 'all' | 'early' | 'finale';

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'R';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export default function ReaderArchive() {
  const [reflections, setReflections] = useState<ReaderReflection[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fallback to curated reflections
    }
    return DEFAULT_REFLECTIONS;
  });

  const [filter, setFilter] = useState<ArchiveFilter>('all');
  const [isComposing, setIsComposing] = useState(false);
  const [author, setAuthor] = useState('');
  const [reference, setReference] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reflections));
    } catch {
      // Ignore storage quota errors
    }
  }, [reflections]);

  const filteredReflections = useMemo(() => {
    if (filter === 'all') return reflections;
    return reflections.filter((item) => {
      const refLower = item.reference.toLowerCase();
      const isFinale =
        refLower.includes('14') ||
        refLower.includes('15') ||
        refLower.includes('16') ||
        refLower.includes('full') ||
        refLower.includes('finale');
      return filter === 'finale' ? isFinale : !isFinale;
    });
  }, [filter, reflections]);

  const leadEntry = filteredReflections[0] ?? null;
  const secondaryEntries = filteredReflections.slice(1);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleanNote = note.trim();
    if (!cleanNote) {
      setError('Write a brief reflection before archiving.');
      return;
    }

    const entry: ReaderReflection = {
      id: `ref-${Date.now()}`,
      author: author.trim() || 'Anonymous Reader',
      reference: reference.trim() || 'Full Series',
      date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      note: cleanNote,
    };

    setReflections((prev) => [entry, ...prev]);
    setFilter('all');
    setAuthor('');
    setReference('');
    setNote('');
    setError('');
    setIsComposing(false);
  };

  return (
    <section
      id="archive"
      className="border-b border-[#EAE3DC]/10 bg-[#0D0C11] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter + Compose Action */}
        <div className="flex flex-col gap-6 border-b border-[#EAE3DC]/12 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              className="font-display text-2xl font-semibold tracking-[0.03em] text-[#EAE3DC] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Digital Memory Archive
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#9C938C]">
              Collected impressions from readers who walked through Takopi’s sixteen chapters.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Filter reader reflections"
              className="inline-flex items-center border border-[#EAE3DC]/15 bg-[#09090C] p-1"
            >
              {(
                [
                  { id: 'all', label: 'All Entries' },
                  { id: 'early', label: 'Chapters 01–13' },
                  { id: 'finale', label: 'Finale & Full' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[34px] px-3 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    filter === tab.id
                      ? 'bg-[#17161D] text-[#D88C9A]'
                      : 'text-[#9C938C] hover:text-[#EAE3DC]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setIsComposing((prev) => !prev);
                setError('');
              }}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#D88C9A] px-5 py-2 text-xs font-semibold tracking-wide text-[#09090C] transition-colors hover:bg-[#E5A4B0] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EAE3DC]"
            >
              {isComposing ? (
                <>
                  <X className="h-3.5 w-3.5" />
                  <span>Close Form</span>
                </>
              ) : (
                <>
                  <Feather className="h-3.5 w-3.5" />
                  <span>Leave a Reflection</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Compose Form */}
        {isComposing && (
          <form
            onSubmit={handleSubmit}
            className="mt-8 border border-[#D88C9A]/35 bg-[#111015] p-6 sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-[#EAE3DC]/10 pb-4">
              <div>
                <h3 className="font-display text-lg font-semibold text-[#EAE3DC]">
                  Archive Your Impression
                </h3>
                <p className="mt-0.5 text-xs text-[#9C938C]">
                  Record a short note for future readers of the archive.
                </p>
              </div>
              <span className="font-mono text-xs tabular-nums text-[#9C938C]">
                {note.length}/280
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="reader-author" className="block text-xs text-[#9C938C]">
                  Name or Alias
                </label>
                <input
                  id="reader-author"
                  type="text"
                  maxLength={40}
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g. Haru K."
                  className="mt-1.5 min-h-[44px] w-full border border-[#EAE3DC]/15 bg-[#09090C] px-3.5 text-sm text-[#EAE3DC] placeholder:text-[#78706A] focus:border-[#D88C9A] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="reader-ref" className="block text-xs text-[#9C938C]">
                  Chapter or Episode Reference
                </label>
                <input
                  id="reader-ref"
                  type="text"
                  maxLength={40}
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  placeholder="e.g. Chapter 16"
                  className="mt-1.5 min-h-[44px] w-full border border-[#EAE3DC]/15 bg-[#09090C] px-3.5 text-sm text-[#EAE3DC] placeholder:text-[#78706A] focus:border-[#D88C9A] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="reader-note" className="block text-xs text-[#9C938C]">
                Reflection
              </label>
              <textarea
                id="reader-note"
                rows={3}
                maxLength={280}
                value={note}
                onChange={(e) => {
                  setNote(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Share a quiet thought on the manga..."
                className="mt-1.5 w-full border border-[#EAE3DC]/15 bg-[#09090C] p-3.5 text-sm text-[#EAE3DC] placeholder:text-[#78706A] focus:border-[#D88C9A] focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="mt-2 text-xs text-[#E27D8B]">
                {error}
              </p>
            )}

            <div className="mt-5 flex justify-end">
              <button
                type="submit"
                className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#D88C9A] px-6 py-2 text-xs font-semibold tracking-wide text-[#09090C] transition-colors hover:bg-[#E5A4B0] cursor-pointer"
              >
                Publish to Archive
              </button>
            </div>
          </form>
        )}

        {/* Featured Lead Reflection */}
        {leadEntry ? (
          <div className="mt-10 space-y-6">
            <article className="relative overflow-hidden border border-[#EAE3DC]/15 bg-[radial-gradient(ellipse_at_top_right,rgba(216,140,154,0.08),#111015_65%)] p-6 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9C938C]">
                <span className="font-mono tabular-nums text-[#D88C9A]">
                  Archive Entry 01 <span aria-hidden="true">·</span> Featured Note
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#9C938C]">
                  <BookOpen className="h-3.5 w-3.5 text-[#D88C9A]" />
                  {leadEntry.reference}
                </span>
              </div>

              <div className="mt-6 flex items-start gap-4">
                <Quote
                  aria-hidden="true"
                  className="hidden h-7 w-7 shrink-0 text-[#D88C9A]/45 sm:block"
                />
                <blockquote className="max-w-3xl font-display text-lg leading-relaxed text-[#EAE3DC] sm:text-2xl">
                  “{leadEntry.note}”
                </blockquote>
              </div>

              <div className="mt-8 flex items-center gap-3 border-t border-[#EAE3DC]/10 pt-5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#EAE3DC]/15 bg-[#17161D] font-display text-xs font-semibold text-[#D88C9A]">
                  {getInitials(leadEntry.author)}
                </div>
                <div className="text-xs text-[#9C938C]">
                  <p className="font-medium text-[#EAE3DC]">{leadEntry.author}</p>
                  <p className="mt-0.5">
                    {leadEntry.reference} <span aria-hidden="true">·</span> {leadEntry.date}
                  </p>
                </div>
              </div>
            </article>

            {/* Secondary Archival Entries */}
            {secondaryEntries.length > 0 && (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {secondaryEntries.map((item, idx) => (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between border border-[#EAE3DC]/12 bg-[#111015] p-6 transition-colors duration-150 hover:border-[#D88C9A]/40"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#9C938C]">
                        <span className="font-mono tabular-nums text-[#D88C9A]">
                          Entry {String(idx + 2).padStart(2, '0')}
                        </span>
                        <span>{item.reference}</span>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed tracking-[0.01em] text-[#EAE3DC]/90">
                        “{item.note}”
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-3 border-t border-[#EAE3DC]/10 pt-4">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#EAE3DC]/15 bg-[#17161D] font-display text-[11px] font-semibold text-[#D88C9A]">
                        {getInitials(item.author)}
                      </div>
                      <div className="min-w-0 text-xs text-[#9C938C]">
                        <p className="truncate font-medium text-[#EAE3DC]">{item.author}</p>
                        <p className="truncate">{item.date}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="mt-10 border border-[#EAE3DC]/12 bg-[#111015] p-10 text-center">
            <p className="font-display text-base text-[#EAE3DC]">
              No entries match this chapter filter.
            </p>
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="mt-3 text-xs font-medium text-[#D88C9A] hover:text-[#EAE3DC] cursor-pointer"
            >
              Show all reflections
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
