import {
  CSSProperties,
  PointerEvent,
  WheelEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Columns2,
  Loader2,
  Move,
  NotebookText,
  RotateCcw,
  Rows3,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { MANGA_CHAPTERS, loadChapterPages } from '../data/mangaData';

interface MangaReaderPageProps {
  chapterId: string;
}

type ReaderMode = 'strip' | 'page';

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.25;

interface MangaPageImageProps {
  src: string;
  alt: string;
  pageLabel: string;
  mode: ReaderMode;
  className?: string;
  style?: CSSProperties;
}

function MangaPageImage({
  src,
  alt,
  pageLabel,
  mode,
  className = '',
  style,
}: MangaPageImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const [retryCount, setRetryCount] = useState(0);

  const encodedSrc = encodeURI(src);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setStatus('loaded');
    } else {
      setStatus('loading');
    }
  }, [encodedSrc, retryCount]);

  if (mode === 'page') {
    return (
      <div className="relative flex h-full w-full items-center justify-center">
        {status === 'loading' && (
          <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-3">
            <div className="flex flex-col items-center gap-2.5 border border-[#EAE3DC]/12 bg-[#111015]/95 px-6 py-5">
              <Loader2 className="h-6 w-6 animate-spin text-[#D88C9A]" />
              <span className="font-mono text-xs tabular-nums text-[#EAE3DC]">
                Loading {pageLabel}…
              </span>
            </div>
          </div>
        )}

        {status === 'error' ? (
          <div className="z-10 flex flex-col items-center gap-3 border border-[#EAE3DC]/15 bg-[#111015] px-6 py-5 text-center">
            <p className="font-mono text-xs text-[#9C938C]">Could not load {pageLabel}</p>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setStatus('loading');
                setRetryCount((c) => c + 1);
              }}
              className="border border-[#D88C9A]/50 px-3 py-1.5 text-xs font-medium text-[#D88C9A] hover:bg-[#D88C9A]/10 cursor-pointer"
            >
              Retry
            </button>
          </div>
        ) : (
          <img
            ref={imgRef}
            key={`${encodedSrc}-${retryCount}`}
            src={encodedSrc}
            alt={alt}
            loading="eager"
            decoding="async"
            draggable={false}
            referrerPolicy="no-referrer"
            onLoad={() => setStatus('loaded')}
            onError={() => setStatus('error')}
            style={style}
            className={`${className} transition-opacity duration-200 ${
              status === 'loaded' ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}
      </div>
    );
  }

  return (
    <div className="relative w-full bg-[#111015]">
      {status === 'loading' && (
        <div className="flex min-h-[420px] w-full flex-col items-center justify-center gap-3 bg-[#111015] sm:min-h-[620px]">
          <Loader2 className="h-6 w-6 animate-spin text-[#D88C9A]" />
          <span className="font-mono text-xs tabular-nums text-[#9C938C]">
            Loading {pageLabel}…
          </span>
        </div>
      )}

      {status === 'error' ? (
        <div className="flex min-h-[260px] w-full flex-col items-center justify-center gap-3 bg-[#111015] p-6 text-center">
          <p className="font-mono text-xs text-[#9C938C]">Could not load {pageLabel}</p>
          <button
            type="button"
            onClick={() => {
              setStatus('loading');
              setRetryCount((c) => c + 1);
            }}
            className="border border-[#D88C9A]/50 px-3 py-1.5 text-xs font-medium text-[#D88C9A] hover:bg-[#D88C9A]/10 cursor-pointer"
          >
            Retry
          </button>
        </div>
      ) : (
        <img
          ref={imgRef}
          key={`${encodedSrc}-${retryCount}`}
          src={encodedSrc}
          alt={alt}
          loading="eager"
          decoding="async"
          draggable={false}
          referrerPolicy="no-referrer"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`${
            status === 'loaded'
              ? 'relative block h-auto w-full opacity-100'
              : 'pointer-events-none absolute inset-0 h-full w-full object-contain opacity-0'
          } select-none transition-opacity duration-200 ${className}`}
        />
      )}
    </div>
  );
}

export default function MangaReaderPage({ chapterId }: MangaReaderPageProps) {
  const initialIndex = MANGA_CHAPTERS.findIndex((ch) => ch.id === chapterId);
  const [chapterIndex, setChapterIndex] = useState(initialIndex >= 0 ? initialIndex : 0);
  const [mode, setMode] = useState<ReaderMode>('strip');
  const [activePage, setActivePage] = useState(0);

  // Zoom & Pan state
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const [pages, setPages] = useState<string[]>([]);
  const [loadingChapter, setLoadingChapter] = useState(true);

  const stripViewportRef = useRef<HTMLDivElement>(null);
  const figureRefs = useRef<(HTMLElement | null)[]>([]);
  const dragStartRef = useRef<{
    clientX: number;
    clientY: number;
    panX: number;
    panY: number;
    scrollLeft: number;
    scrollTop: number;
  } | null>(null);

  const chapter = MANGA_CHAPTERS[chapterIndex] ?? MANGA_CHAPTERS[0];

  useEffect(() => {
    let cancelled = false;
    setLoadingChapter(true);
    setPages([]);
    setActivePage(0);
    figureRefs.current = [];

    loadChapterPages(chapter.id)
      .then((loaded) => {
        if (!cancelled) {
          setPages(loaded);
          setLoadingChapter(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setPages([]);
          setLoadingChapter(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [chapter.id]);

  useEffect(() => {
    document.title = `${chapter.code} · ${chapter.title} | Takopi’s Original Sin`;
  }, [chapter.code, chapter.title]);

  const resetView = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  const handleZoomIn = useCallback(() => {
    setZoom((prev) => Math.min(MAX_ZOOM, Number((prev + ZOOM_STEP).toFixed(2))));
  }, []);

  const handleZoomOut = useCallback(() => {
    setZoom((prev) => {
      const next = Math.max(MIN_ZOOM, Number((prev - ZOOM_STEP).toFixed(2)));
      if (next === 1) {
        setPan({ x: 0, y: 0 });
      }
      return next;
    });
  }, []);

  const goToPage = useCallback(
    (nextIndex: number) => {
      if (pages.length === 0) return;
      const clamped = Math.max(0, Math.min(pages.length - 1, nextIndex));
      setActivePage(clamped);

      if (mode === 'page') {
        resetView();
      } else {
        const targetEl = figureRefs.current[clamped];
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    },
    [mode, pages.length, resetView]
  );

  const switchChapter = (newIdx: number) => {
    const clamped = Math.max(0, Math.min(MANGA_CHAPTERS.length - 1, newIdx));
    setChapterIndex(clamped);
    setActivePage(0);
    resetView();
    const target = MANGA_CHAPTERS[clamped];
    if (target) {
      const url = new URL(window.location.href);
      url.searchParams.set('manga', target.id);
      window.history.replaceState({}, '', url.toString());
    }
    if (stripViewportRef.current) {
      stripViewportRef.current.scrollTo({ top: 0, left: 0 });
    }
  };

  // Track visible page in Strip mode on scroll
  const handleStripScroll = () => {
    if (mode !== 'strip' || pages.length === 0) return;
    const viewport = stripViewportRef.current;
    if (!viewport) return;

    const viewportTop = viewport.getBoundingClientRect().top;
    const targetLine = viewportTop + viewport.clientHeight * 0.25;
    let closestIdx = 0;
    let closestDistance = Infinity;

    for (let i = 0; i < pages.length; i++) {
      const el = figureRefs.current[i];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      const distance = Math.abs(rect.top - targetLine);
      if (rect.top <= targetLine && rect.bottom >= targetLine) {
        closestIdx = i;
        break;
      }
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIdx = i;
      }
    }

    setActivePage(closestIdx);
  };

  // Drag-to-move for both Strip Mode (panning scrolled viewport) and Page Mode (2D transform pan)
  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button')) return;
    if (zoom <= 1 && mode === 'strip') return;
    if (event.button !== 0 && event.pointerType === 'mouse') return;

    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);

    dragStartRef.current = {
      clientX: event.clientX,
      clientY: event.clientY,
      panX: pan.x,
      panY: pan.y,
      scrollLeft: stripViewportRef.current?.scrollLeft ?? 0,
      scrollTop: stripViewportRef.current?.scrollTop ?? 0,
    };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;

    const dx = event.clientX - dragStartRef.current.clientX;
    const dy = event.clientY - dragStartRef.current.clientY;

    if (mode === 'page') {
      setPan({
        x: dragStartRef.current.panX + dx,
        y: dragStartRef.current.panY + dy,
      });
    } else if (stripViewportRef.current) {
      stripViewportRef.current.scrollLeft = dragStartRef.current.scrollLeft - dx;
      stripViewportRef.current.scrollTop = dragStartRef.current.scrollTop - dy;
    }
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    dragStartRef.current = null;
    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      // Ignore if pointer capture already released
    }
  };

  const handlePageWheel = (event: WheelEvent<HTMLDivElement>) => {
    if (mode !== 'page') return;
    if (event.ctrlKey || event.metaKey || zoom > 1) {
      event.preventDefault();
      if (event.deltaY < 0) {
        handleZoomIn();
      } else {
        handleZoomOut();
      }
    }
  };

  const handleDoubleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest('button')) return;
    if (zoom > 1) {
      resetView();
    } else {
      setZoom(2);
    }
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === '+' || event.key === '=') {
        handleZoomIn();
      } else if (event.key === '-') {
        handleZoomOut();
      } else if (event.key === '0') {
        resetView();
      } else if (pages.length > 0) {
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          goToPage(activePage + 1);
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          goToPage(activePage - 1);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activePage, goToPage, handleZoomIn, handleZoomOut, pages.length, resetView]);

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-[#070709] text-[#EAE3DC]">
      {/* Sticky Reader Toolbar */}
      <header className="shrink-0 z-40 border-b border-[#EAE3DC]/12 bg-[#0B0A0F]/95 backdrop-blur-md">
        <div className="mx-auto flex flex-wrap items-center justify-between gap-2.5 px-3 py-2.5 sm:px-6">
          {/* Left: Back + Chapter Info */}
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <a
              href="/"
              className="inline-flex h-10 items-center gap-1.5 border border-[#EAE3DC]/15 bg-[#121118] px-3 text-xs font-medium text-[#EAE3DC] transition-colors hover:border-[#D88C9A] hover:text-[#D88C9A] whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Archive</span>
            </a>

            <div className="min-w-0">
              <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold tabular-nums text-[#D88C9A]">
                <NotebookText className="h-3.5 w-3.5 shrink-0" />
                <span>{chapter.code}</span>
                {pages.length > 0 && (
                  <span className="text-[#9C938C]">
                    · {String(activePage + 1).padStart(2, '0')}/
                    {String(pages.length).padStart(2, '0')}
                  </span>
                )}
              </p>
              <h1 className="font-display truncate text-sm font-semibold text-[#EAE3DC] sm:text-base">
                {chapter.title}
              </h1>
            </div>
          </div>

          {/* Center/Right: Mode + Zoom + Chapter Switcher */}
          <div className="flex flex-line items-center gap-2">
            {/* Strip vs Page Mode (labels hidden on mobile) */}
            <div
              role="group"
              aria-label="Reader layout mode"
              className="inline-flex items-center border border-[#EAE3DC]/15 bg-[#121118] p-0.5"
            >
              <button
                type="button"
                aria-label="Strip view"
                title="Strip view"
                onClick={() => {
                  setMode('strip');
                  resetView();
                }}
                className={`inline-flex h-8 items-center gap-1.5 px-2.5 text-xs font-medium transition-colors cursor-pointer ${
                  mode === 'strip'
                    ? 'bg-[#D88C9A] text-[#09090C]'
                    : 'text-[#9C938C] hover:text-[#EAE3DC]'
                }`}
              >
                <Rows3 className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden sm:inline">Strip</span>
              </button>
              <button
                type="button"
                aria-label="Page view"
                title="Page view"
                onClick={() => {
                  setMode('page');
                  resetView();
                }}
                className={`inline-flex h-8 items-center gap-1.5 px-2.5 text-xs font-medium transition-colors cursor-pointer ${
                  mode === 'page'
                    ? 'bg-[#D88C9A] text-[#09090C]'
                    : 'text-[#9C938C] hover:text-[#EAE3DC]'
                }`}
              >
                <Columns2 className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden sm:inline">Page</span>
              </button>
            </div>

            {/* Zoom Controls */}
            <div className="inline-flex items-center border border-[#EAE3DC]/15 bg-[#121118]">
              <button
                type="button"
                aria-label="Zoom out"
                title="Zoom out (-)"
                disabled={zoom <= MIN_ZOOM}
                onClick={handleZoomOut}
                className="inline-flex h-9 w-9 items-center justify-center text-[#EAE3DC] transition-colors hover:text-[#D88C9A] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="min-w-[46px] text-center font-mono text-xs tabular-nums text-[#EAE3DC]">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                aria-label="Zoom in"
                title="Zoom in (+)"
                disabled={zoom >= MAX_ZOOM}
                onClick={handleZoomIn}
                className="inline-flex h-9 w-9 items-center justify-center text-[#EAE3DC] transition-colors hover:text-[#D88C9A] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Reset zoom and position"
                title="Reset view (0)"
                onClick={resetView}
                className="inline-flex h-9 w-9 items-center justify-center border-l border-[#EAE3DC]/12 text-[#9C938C] transition-colors hover:text-[#D88C9A] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Chapter Stepper */}
            <div className="inline-flex items-center border border-[#EAE3DC]/15 bg-[#121118]">
              <button
                type="button"
                aria-label="Previous chapter"
                title="Previous chapter"
                disabled={chapterIndex <= 0}
                onClick={() => switchChapter(chapterIndex - 1)}
                className="inline-flex h-9 w-9 items-center justify-center text-[#EAE3DC] hover:text-[#D88C9A] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="px-2 font-mono text-xs tabular-nums text-[#9C938C]">
                CH.{chapter.shortNum}
              </span>
              <button
                type="button"
                aria-label="Next chapter"
                title="Next chapter"
                disabled={chapterIndex >= MANGA_CHAPTERS.length - 1}
                onClick={() => switchChapter(chapterIndex + 1)}
                className="inline-flex h-9 w-9 items-center justify-center text-[#EAE3DC] hover:text-[#D88C9A] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Helpful pan hint when zoomed */}
        {zoom > 1 && (
          <div className="flex items-center justify-center gap-2 border-t border-[#EAE3DC]/10 bg-[#111015] py-1 text-[11px] text-[#D88C9A]">
            <Move className="h-3 w-3" />
            <span>Drag anywhere to move · Double-click to reset zoom</span>
          </div>
        )}
      </header>

      {/* Main Manga Reader Viewport */}
      {loadingChapter ? (
        <main className="flex flex-1 items-center justify-center p-6">
          <div className="flex flex-col items-center gap-3 border border-[#EAE3DC]/15 bg-[#111015] px-8 py-7 text-center">
            <Loader2 className="h-6 w-6 animate-spin text-[#D88C9A]" />
            <p className="font-mono text-xs tabular-nums text-[#D88C9A]">{chapter.code}</p>
            <p className="text-sm text-[#EAE3DC]">Loading {chapter.code} pages…</p>
          </div>
        </main>
      ) : pages.length === 0 ? (
        <main className="flex flex-1 items-center justify-center p-6">
          <div className="max-w-md border border-[#EAE3DC]/15 bg-[#111015] p-8 text-center">
            <p className="inline-flex items-center gap-1.5 font-mono text-xs tabular-nums text-[#D88C9A]">
              <NotebookText className="h-3.5 w-3.5" />
              <span>{chapter.code}</span>
            </p>
            <h2 className="font-display mt-2 text-2xl font-semibold text-[#EAE3DC]">
              {chapter.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9C938C]">
              No pages found yet inside{' '}
              <span className="font-mono text-[#EAE3DC]">
                public/assets/manga/Ch{Number(chapter.shortNum)}
              </span>
              . Drop the chapter images into that folder to read them automatically.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => switchChapter(0)}
                className="inline-flex min-h-[42px] items-center bg-[#D88C9A] px-5 text-xs font-semibold text-[#09090C] hover:bg-[#E5A4B0] cursor-pointer"
              >
                Read CH. 01
              </button>
              <a
                href="/"
                className="inline-flex min-h-[42px] items-center border border-[#EAE3DC]/20 px-5 text-xs font-medium text-[#EAE3DC] hover:border-[#D88C9A]"
              >
                Back to Archive
              </a>
            </div>
          </div>
        </main>
      ) : mode === 'strip' ? (
        <main
          ref={stripViewportRef}
          onScroll={handleStripScroll}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onDoubleClick={handleDoubleClick}
          className={`relative flex-1 overflow-auto px-2 py-6 sm:px-6 ${
            zoom > 1
              ? isDragging
                ? 'cursor-grabbing select-none'
                : 'cursor-grab select-none'
              : ''
          }`}
        >
          {/* Desktop Left / Right Page Navigation Arrows in Strip Mode */}
          <button
            type="button"
            aria-label="Previous page"
            title="Previous page (Left Arrow)"
            disabled={activePage <= 0}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              goToPage(activePage - 1);
            }}
            className="hidden md:inline-flex fixed left-5 top-1/2 z-30 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#EAE3DC]/20 bg-black/75 text-[#EAE3DC] backdrop-blur-sm transition-colors hover:border-[#D88C9A] hover:text-[#D88C9A] disabled:opacity-25 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            aria-label="Next page"
            title="Next page (Right Arrow)"
            disabled={activePage >= pages.length - 1}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              goToPage(activePage + 1);
            }}
            className="hidden md:inline-flex fixed right-5 top-1/2 z-30 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#EAE3DC]/20 bg-black/75 text-[#EAE3DC] backdrop-blur-sm transition-colors hover:border-[#D88C9A] hover:text-[#D88C9A] disabled:opacity-25 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div
            style={{ width: `calc(min(100vw - 2rem, 768px) * ${zoom})` }}
            className="mx-auto flex flex-col gap-3 transition-[width] duration-150 ease-out"
          >
            {pages.map((src, idx) => {
              const pageLabel = `Page ${String(idx + 1).padStart(2, '0')}`;
              return (
                <figure
                  key={src}
                  ref={(el) => {
                    figureRefs.current[idx] = el;
                  }}
                  className="relative overflow-hidden border border-[#EAE3DC]/12 bg-[#111015] scroll-mt-4"
                >
                  <MangaPageImage
                    src={src}
                    alt={`${chapter.code} ${pageLabel}`}
                    pageLabel={pageLabel}
                    mode="strip"
                  />
                  <figcaption className="flex items-center justify-between border-t border-[#EAE3DC]/10 bg-[#0D0C11] px-4 py-2 font-mono text-[11px] tabular-nums text-[#9C938C]">
                    <span>
                      {chapter.code} · {chapter.title}
                    </span>
                    <span>
                      {pageLabel} / {String(pages.length).padStart(2, '0')}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </main>
      ) : (
        <main className="relative flex flex-1 flex-col overflow-hidden">
          {/* Single Page Interactive 2D Pan & Zoom Stage */}
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onWheel={handlePageWheel}
            onDoubleClick={handleDoubleClick}
            className={`relative flex flex-1 items-center justify-center overflow-hidden bg-[#050507] p-4 touch-none ${
              isDragging ? 'cursor-grabbing' : zoom > 1 ? 'cursor-grab' : 'cursor-zoom-in'
            }`}
          >
            <MangaPageImage
              src={pages[activePage]}
              alt={`${chapter.code} Page ${activePage + 1}`}
              pageLabel={`Page ${String(activePage + 1).padStart(2, '0')}`}
              mode="page"
              style={{
                transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
              }}
              className={`max-h-[calc(100dvh-140px)] max-w-full select-none object-contain ${
                isDragging ? '' : 'transition-transform duration-150 ease-out'
              }`}
            />

            {/* Left / Right Page Arrows */}
            <button
              type="button"
              aria-label="Previous page"
              title="Previous page (Left Arrow)"
              disabled={activePage <= 0}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                goToPage(activePage - 1);
              }}
              className="absolute left-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#EAE3DC]/20 bg-black/75 text-[#EAE3DC] backdrop-blur-sm transition-colors hover:border-[#D88C9A] hover:text-[#D88C9A] disabled:opacity-25 cursor-pointer disabled:cursor-not-allowed sm:left-5"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              aria-label="Next page"
              title="Next page (Right Arrow)"
              disabled={activePage >= pages.length - 1}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                goToPage(activePage + 1);
              }}
              className="absolute right-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-[#EAE3DC]/20 bg-black/75 text-[#EAE3DC] backdrop-blur-sm transition-colors hover:border-[#D88C9A] hover:text-[#D88C9A] disabled:opacity-25 cursor-pointer disabled:cursor-not-allowed sm:right-5"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Bottom Page Thumbnails / Indicator */}
          <div className="flex items-center gap-1.5 overflow-x-auto border-t border-[#EAE3DC]/12 bg-[#0B0A0F] px-4 py-2.5">
            {pages.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => goToPage(idx)}
                className={`min-h-[34px] min-w-[36px] shrink-0 border px-2 font-mono text-xs tabular-nums transition-colors cursor-pointer ${
                  idx === activePage
                    ? 'border-[#D88C9A] bg-[#D88C9A] text-[#09090C] font-semibold'
                    : 'border-[#EAE3DC]/15 bg-[#121118] text-[#9C938C] hover:text-[#EAE3DC]'
                }`}
              >
                {String(idx + 1).padStart(2, '0')}
              </button>
            ))}
          </div>
        </main>
      )}
    </div>
  );
}
