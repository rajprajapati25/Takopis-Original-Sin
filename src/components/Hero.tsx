import { useState } from 'react';
import { CirclePlay, Instagram } from 'lucide-react';
import { HERO_ARTWORK } from '../data/archiveData';

interface HeroProps {
  onWatchEpisodes: () => void;
}

export default function Hero({ onWatchEpisodes }: HeroProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [textExpanded, setTextExpanded] = useState(false);

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[78vh] items-end overflow-hidden border-b border-[#EAE3DC]/10 bg-[#09090C] sm:min-h-[84vh]"
    >
      <div className="absolute inset-0 -z-10">
        {!imgFailed ? (
          <img
            src={HERO_ARTWORK}
            alt="Takopi, Shizuka, Marina, and Naoki gathered by the concrete pipes"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-[center_35%] opacity-80"
          />
        ) : (
          <div
            aria-hidden="true"
            className="h-full w-full bg-[radial-gradient(ellipse_at_top,#241B22_0%,#09090C_70%)]"
          />
        )}
        <div className="manga-screentone pointer-events-none absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090C] via-[#09090C]/65 to-[#09090C]/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090C]/75 via-[#09090C]/25 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 pb-14 pt-28 sm:px-6 sm:pb-20 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium tracking-[0.18em] uppercase text-[#D88C9A]">
            <a
              href="https://www.instagram.com/takopis.og.sin_hindi/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow @takopis.og.sin_hindi on Instagram"
              className="inline-flex items-center gap-2 rounded-sm border border-[#D88C9A]/30 bg-[#D88C9A]/10 px-2 py-0.5 text-[10px] tracking-[0.14em] text-[#E5A4B0] transition-colors hover:border-[#D88C9A]/60 hover:text-[#D88C9A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D88C9A]"
            >
              <Instagram className="h-3 w-3" />
              <span>@takopis.og.sin_hindi</span>
            </a>
          </div>

          <h1
            className="font-display mt-4 text-4xl font-semibold leading-[1.08] tracking-[0.02em] text-[#EAE3DC] sm:text-5xl lg:text-6xl"
            style={{ textWrap: 'balance' }}
          >
            Smiles Don’t Fix Broken Worlds
          </h1>

          <div className="mt-5 max-w-xl">
            <p
              className={`text-sm leading-relaxed tracking-[0.01em] text-[#C8BFB7] sm:text-base sm:line-clamp-none ${
                textExpanded ? '' : 'line-clamp-1'
              }`}
            >
              An alien from the Happy Planet arrives armed with cheerful gadgets and zero grasp of
              human pain. Step inside sixteen chapters of rewind cameras, quiet cruelty, and
              hard-won empathy.
            </p>
            <button
              type="button"
              onClick={() => setTextExpanded((prev) => !prev)}
              className="mt-1.5 inline-flex cursor-pointer items-center text-xs font-medium text-[#D88C9A] hover:text-[#E5A4B0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D88C9A] sm:hidden"
            >
              {textExpanded ? 'Show less' : 'Show more'}
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onWatchEpisodes}
              className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-[#D88C9A] px-6 py-2.5 text-sm font-semibold tracking-wide text-[#09090C] transition-colors duration-150 hover:bg-[#E5A4B0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EAE3DC]"
            >
              <CirclePlay className="h-4 w-4 shrink-0" />
              <span>Watch Episodes</span>
            </button>

            <a
              href="#characters"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap rounded-sm border border-[#EAE3DC]/20 bg-[#111015]/70 px-6 py-2.5 text-sm font-medium text-[#EAE3DC] transition-colors duration-150 hover:border-[#D88C9A]/60 hover:text-[#D88C9A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D88C9A]"
            >
              Character
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}