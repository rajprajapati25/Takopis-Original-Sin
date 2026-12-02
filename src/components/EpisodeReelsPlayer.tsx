import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Film,
  Play,
  X,
} from 'lucide-react';
import { DEFAULT_EPISODES, EpisodeEntry } from '../data/archiveData';
import { ParsedInstagramReel, parseInstagramReelUrl } from '../utils/instagram';

interface EpisodeReelsPlayerProps {
  activeIndex: number;
  onChangeIndex: (index: number) => void;
}

export default function EpisodeReelsPlayer({
  activeIndex,
  onChangeIndex,
}: EpisodeReelsPlayerProps) {
  const episodes: EpisodeEntry[] = DEFAULT_EPISODES;
  const [fullscreenOpen, setFullscreenOpen] = useState(false);
  const [activeReelIndex, setActiveReelIndex] = useState(0);
  const [failedCovers, setFailedCovers] = useState<Record<string, boolean>>({});
  const feedRef = useRef<HTMLDivElement>(null);
  const scrollSettleTimerRef = useRef<number | null>(null);

  const current = episodes[activeIndex] ?? episodes[0];

  const parsedReels = useMemo<ParsedInstagramReel[]>(() => {
    return current.reels
      .map((url) => parseInstagramReelUrl(url))
      .filter((item): item is ParsedInstagramReel => item !== null);
  }, [current.reels]);

  const hasMorePlanned = parsedReels.length > 0 && parsedReels.length < current.reelCount;
  const totalSlides =
    parsedReels.length === 0 ? 1 : parsedReels.length + (hasMorePlanned ? 1 : 0);

  const selectEpisode = (index: number) => {
    onChangeIndex(index);
    setActiveReelIndex(0);
  };

  const handlePrevEpisode = () => {
    onChangeIndex(activeIndex === 0 ? episodes.length - 1 : activeIndex - 1);
    setActiveReelIndex(0);
  };

  const handleNextEpisode = () => {
    onChangeIndex(activeIndex === episodes.length - 1 ? 0 : activeIndex + 1);
    setActiveReelIndex(0);
  };

  const openFullscreenReels = (episodeIdx?: number) => {
    if (typeof episodeIdx === 'number' && episodeIdx !== activeIndex) {
      onChangeIndex(episodeIdx);
    }
    setActiveReelIndex(0);
    setFullscreenOpen(true);
  };

  const scrollToSlide = (slideIdx: number) => {
    const el = feedRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(totalSlides - 1, slideIdx));
    const slide = el.children.item(clamped);
    if (!slide) return;
    const top =
      slide.getBoundingClientRect().top -
      el.getBoundingClientRect().top +
      el.scrollTop;
    el.scrollTo({
      top,
      behavior: 'smooth',
    });
  };

  const handleFeedScroll = () => {
    if (scrollSettleTimerRef.current !== null) {
      window.clearTimeout(scrollSettleTimerRef.current);
    }

    scrollSettleTimerRef.current = window.setTimeout(() => {
      scrollSettleTimerRef.current = null;
      const el = feedRef.current;
      if (!el || el.clientHeight === 0) return;

      const feedTop = el.getBoundingClientRect().top;
      let nextIdx = 0;
      let closestDistance = Number.POSITIVE_INFINITY;
      Array.from(el.children).forEach((slide, index) => {
        const distance = Math.abs(
          slide.getBoundingClientRect().top - feedTop
        );
        if (distance < closestDistance) {
          closestDistance = distance;
          nextIdx = index;
        }
      });

      if (nextIdx >= 0 && nextIdx < totalSlides) {
        setActiveReelIndex(nextIdx);
      }
    }, 180);
  };

  useEffect(() => {
    return () => {
      if (scrollSettleTimerRef.current !== null) {
        window.clearTimeout(scrollSettleTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!fullscreenOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setFullscreenOpen(false);
      } else if (event.key === 'ArrowDown' || event.key === 'PageDown') {
        event.preventDefault();
        scrollToSlide(activeReelIndex + 1);
      } else if (event.key === 'ArrowUp' || event.key === 'PageUp') {
        event.preventDefault();
        scrollToSlide(activeReelIndex - 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [fullscreenOpen, activeReelIndex, totalSlides]);

  useLayoutEffect(() => {
    if (fullscreenOpen && feedRef.current) {
      feedRef.current.scrollTo({ top: 0, behavior: 'auto' });
      setActiveReelIndex(0);
    }
  }, [activeIndex, fullscreenOpen]);

  return (
    <section
      id="episodes"
      className="border-b border-[#EAE3DC]/10 bg-[#09090C] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-row items-center justify-between gap-2 sm:gap-4">
          <div className="min-w-0">
            <h2
              className="font-display text-xl font-semibold tracking-[0.03em] text-[#EAE3DC] sm:text-3xl truncate"
              style={{ textWrap: 'balance' }}
            >
              Episodes List
            </h2>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span className="font-mono text-xs tabular-nums text-[#9C938C] whitespace-nowrap">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(episodes.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                aria-label="Previous episode"
                onClick={handlePrevEpisode}
                className="inline-flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center border border-[#EAE3DC]/15 bg-[#111015] text-[#EAE3DC] transition-colors hover:border-[#D88C9A] hover:text-[#D88C9A] active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D88C9A]"
              >
                <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
              <button
                type="button"
                aria-label="Next episode"
                onClick={handleNextEpisode}
                className="inline-flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center border border-[#EAE3DC]/15 bg-[#111015] text-[#EAE3DC] transition-colors hover:border-[#D88C9A] hover:text-[#D88C9A] active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D88C9A]"
              >
                <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Cover Stage — Click Play to Launch Fullscreen 9:16 Reels Feed */}
        <div className="relative mt-8 overflow-hidden border border-[#EAE3DC]/12 bg-[#111015]">
          <div className="relative isolate aspect-[16/10] min-h-[340px] w-full overflow-hidden sm:aspect-[16/9] lg:max-h-[540px]">
            {!failedCovers[current.id] ? (
              <img
                src={current.coverImage}
                alt={current.imageAlt}
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedCovers((prev) => ({ ...prev, [current.id]: true }))
                }
                className="h-full w-full object-cover object-center opacity-75 transition-opacity duration-200"
              />
            ) : (
              <div className="h-full w-full bg-[radial-gradient(circle_at_center,#1F181E_0%,#09090C_75%)]" />
            )}

            <div className="manga-screentone absolute inset-0 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09090C] via-[#09090C]/45 to-[#09090C]/30" />

            {/* Center Cover Play Icon */}
            <div className="absolute inset-0 z-10 flex items-center justify-center">
              <button
                type="button"
                aria-label={`Play ${current.title} Reels in fullscreen`}
                onClick={() => openFullscreenReels()}
                className="group inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#D88C9A]/70 bg-[#09090C]/75 text-[#EAE3DC] backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:border-[#D88C9A] hover:bg-[#D88C9A] hover:text-[#09090C] active:scale-95 cursor-pointer sm:h-20 sm:w-20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D88C9A]"
              >
                <Play className="h-6 w-6 translate-x-0.5 fill-current sm:h-7 sm:w-7" />
              </button>
            </div>

            {/* Minimalist Bottom Overlay */}
            <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-1.5 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-8">
              <div>
                <p className="font-mono text-xs tabular-nums text-[#D88C9A]">
                  {current.number} <span aria-hidden="true">·</span> {current.chapterRef}{' '}
                  <span aria-hidden="true">·</span> {current.reelCount} Reels
                </p>
                <h3 className="font-display mt-1 text-xl font-semibold text-[#EAE3DC] sm:text-2xl">
                  {current.title}
                </h3>
                <p className="mt-1 max-w-xl text-xs text-[#C8BFB7] sm:text-sm">
                  {current.synopsis}
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 text-xs text-[#9C938C] shrink-0">
                <Film className="h-3.5 w-3.5 text-[#D88C9A]" />
                <span className="font-mono tabular-nums">
                  {parsedReels.length}/{current.reelCount} Ready
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 6-Episode Cover Strip */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {episodes.map((ep, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <div
                key={ep.id}
                className={`group relative flex aspect-[4/3] flex-col justify-end overflow-hidden border transition-colors duration-150 ${
                  isSelected
                    ? 'border-[#D88C9A] bg-[#17161D]'
                    : 'border-[#EAE3DC]/12 bg-[#111015] hover:border-[#EAE3DC]/40'
                }`}
              >
                <button
                  type="button"
                  onClick={() => selectEpisode(idx)}
                  aria-label={`Select ${ep.number} ${ep.title}`}
                  className="absolute inset-0 z-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D88C9A]"
                >
                  {!failedCovers[ep.id] ? (
                    <img
                      src={ep.coverImage}
                      alt={ep.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedCovers((prev) => ({ ...prev, [ep.id]: true }))
                      }
                      className="h-full w-full object-cover opacity-70 transition-transform duration-200 group-hover:scale-105"
                    />
                  ) : (
                    <div className="h-full w-full bg-[#17161D]" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090C] via-[#09090C]/55 to-transparent" />
                </button>

                <div className="relative z-10 flex items-center justify-between px-3 pt-2.5 pointer-events-none">
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isSelected ? 'text-[#D88C9A]' : 'text-[#9C938C]'
                    }`}
                  >
                    {ep.number}
                  </span>
                  <button
                    type="button"
                    aria-label={`Play ${ep.number} Reels`}
                    onClick={() => openFullscreenReels(idx)}
                    className={`pointer-events-auto inline-flex h-7 w-7 items-center justify-center rounded-full border transition-transform hover:scale-105 cursor-pointer ${
                      isSelected
                        ? 'border-[#D88C9A] bg-[#D88C9A] text-[#09090C]'
                        : 'border-[#EAE3DC]/25 bg-[#09090C]/75 text-[#EAE3DC] hover:border-[#D88C9A]'
                    }`}
                  >
                    <Play className="h-2.5 w-2.5 translate-x-px fill-current" />
                  </button>
                </div>

                <div className="relative z-10 mt-auto p-3 pointer-events-none">
                  <p className="font-display truncate text-xs font-semibold text-[#EAE3DC]">
                    {ep.title}
                  </p>
                  <p className="font-mono text-[10px] tabular-nums text-[#9C938C]">
                    {ep.reelCount} Reels
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Vertical Scroll-Snap 9:16 Video-Only Reels Viewer */}
      {fullscreenOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${current.number} Video Player`}
          className="fixed inset-0 z-50 bg-black text-[#EAE3DC]"
        >
          {/* Floating Minimal Top Bar */}
          <div className="pointer-events-none fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-3 bg-gradient-to-b from-black/80 via-black/35 to-transparent px-4 py-3 sm:px-6">
            <div className="pointer-events-auto flex min-w-0 items-center gap-3">
              <span className="font-mono text-xs font-semibold tabular-nums text-[#D88C9A] whitespace-nowrap">
                {current.number}
              </span>
              <span aria-hidden="true" className="text-[#EAE3DC]/30">
                ·
              </span>
              <p className="font-display truncate text-xs font-semibold text-[#EAE3DC] sm:text-sm">
                {current.title}
              </p>
              <span className="font-mono text-xs tabular-nums text-[#9C938C] whitespace-nowrap">
                {activeReelIndex < parsedReels.length
                  ? `${String(activeReelIndex + 1).padStart(2, '0')} / ${String(
                      current.reelCount
                    ).padStart(2, '0')}`
                  : `${parsedReels.length} / ${current.reelCount}`}
              </span>
            </div>

            <button
              type="button"
              aria-label="Close fullscreen player"
              onClick={() => setFullscreenOpen(false)}
              className="pointer-events-auto inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black/70 text-[#EAE3DC] backdrop-blur-sm transition-colors hover:text-[#D88C9A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D88C9A]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Right-Side Vertical Scroll Arrows */}
          {totalSlides > 1 && (
            <div className="fixed right-3 top-1/2 z-30 flex -translate-y-1/2 flex-col items-center gap-2 sm:right-6">
              <button
                type="button"
                aria-label="Previous Video"
                disabled={activeReelIndex <= 0}
                onClick={() => scrollToSlide(activeReelIndex - 1)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-[#EAE3DC] backdrop-blur-sm transition-colors hover:text-[#D88C9A] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronUp className="h-5 w-5" />
              </button>
              <span className="font-mono text-[11px] tabular-nums text-[#9C938C]">
                {activeReelIndex + 1}/{totalSlides}
              </span>
              <button
                type="button"
                aria-label="Next Video"
                disabled={activeReelIndex >= totalSlides - 1}
                onClick={() => scrollToSlide(activeReelIndex + 1)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-[#EAE3DC] backdrop-blur-sm transition-colors hover:text-[#D88C9A] disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronDown className="h-5 w-5" />
              </button>
            </div>
          )}

          {/* Vertical Scroll-Snap Reels Feed */}
          <div
            ref={feedRef}
            onScroll={handleFeedScroll}
            className="h-dvh w-full snap-y snap-mandatory overflow-y-scroll overscroll-contain scroll-smooth"
          >
            {parsedReels.length === 0 ? (
              <div className="flex h-dvh w-full snap-start snap-always items-center justify-center px-3 pb-4 pt-14">
                <div className="relative flex aspect-[9/16] w-full max-w-[min(430px,calc((100dvh-76px)*9/16))] flex-col justify-end overflow-hidden bg-[#111015] p-6">
                  <img
                    src={current.coverImage}
                    alt={current.imageAlt}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 h-full w-full object-cover opacity-45"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />
                  <div className="relative z-10">
                    <p className="font-mono text-xs tabular-nums text-[#D88C9A]">
                      {current.number} · 0 / {current.reelCount} Videos Linked
                    </p>
                    <h3 className="font-display mt-2 text-2xl font-semibold text-[#EAE3DC]">
                      {current.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#C8BFB7]">
                      Add the {current.reelCount} video URLs to{' '}
                      <span className="font-mono text-[#EAE3DC]">reels</span> for{' '}
                      <span className="font-mono text-[#EAE3DC]">{current.id}</span> in{' '}
                      <span className="font-mono text-[#D88C9A]">src/data/archiveData.ts</span>.
                    </p>
                    <div className="mt-5 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={handlePrevEpisode}
                        className="inline-flex min-h-[42px] items-center gap-1.5 bg-white/10 px-4 text-xs font-medium text-[#EAE3DC] hover:bg-white/20 cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        Prev Ep
                      </button>
                      <button
                        type="button"
                        onClick={handleNextEpisode}
                        className="inline-flex min-h-[42px] items-center gap-1.5 bg-[#D88C9A] px-4 text-xs font-semibold text-[#09090C] hover:bg-[#E5A4B0] cursor-pointer"
                      >
                        Next Ep
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <>
                {parsedReels.map((reel, idx) => {
                  const isActiveSlide = idx === activeReelIndex;
                  return (
                    <div
                      key={`${reel.code}-${idx}`}
                      className="relative flex h-dvh w-full snap-start snap-always items-center justify-center px-2 pb-4 pt-14 sm:px-6"
                    >
                      {/* Clean 9:16 Video-Only Viewport — crops out embed header, borders, and footer comments */}
                      <div className="relative aspect-[9/16] w-full max-w-[min(430px,calc((100dvh-76px)*9/16))] overflow-hidden bg-black">
                        {isActiveSlide ? (
                          <iframe
                            src={reel.embedUrl}
                            title={`${current.number} Part ${idx + 1}`}
                            scrolling="no"
                            className="absolute -left-[2px] -top-[54px] h-[calc(100%+260px)] w-[calc(100%+4px)] border-0 bg-black"
                            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                            allowFullScreen
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center bg-[#09090C] p-6 text-center">
                            <img
                              src={current.coverImage}
                              alt=""
                              referrerPolicy="no-referrer"
                              className="absolute inset-0 h-full w-full object-cover opacity-25"
                            />
                            <span className="relative z-10 font-mono text-xs tabular-nums text-[#D88C9A]">
                              {current.number} · Part {String(idx + 1).padStart(2, '0')}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {hasMorePlanned && (
                  <div className="relative flex h-dvh w-full snap-start snap-always items-center justify-center px-4 pb-6 pt-14">
                    <div className="relative flex aspect-[9/16] w-full max-w-[min(430px,calc((100dvh-76px)*9/16))] flex-col justify-between overflow-hidden bg-[#111015] p-6">
                      <img
                        src={current.coverImage}
                        alt={current.imageAlt}
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 h-full w-full object-cover opacity-35"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-black/40" />

                      <div className="relative z-10">
                        <p className="font-mono text-xs tabular-nums text-[#D88C9A]">
                          {current.number} · {parsedReels.length} of {current.reelCount} Parts
                          Loaded
                        </p>
                      </div>

                      <div className="relative z-10">
                        <h3 className="font-display text-2xl font-semibold text-[#EAE3DC]">
                          End of Loaded Parts
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#C8BFB7]">
                          Scroll up to replay or continue to the next episode.
                        </p>
                        <div className="mt-5 flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => scrollToSlide(0)}
                            className="inline-flex min-h-[42px] items-center bg-white/10 px-4 text-xs font-medium text-[#EAE3DC] hover:bg-white/20 cursor-pointer"
                          >
                            Replay EP. {current.num}
                          </button>
                          <button
                            type="button"
                            onClick={handleNextEpisode}
                            className="inline-flex min-h-[42px] items-center gap-1.5 bg-[#D88C9A] px-4 text-xs font-semibold text-[#09090C] hover:bg-[#E5A4B0] cursor-pointer"
                          >
                            Next Episode
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
