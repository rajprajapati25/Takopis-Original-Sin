import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, TvMinimalPlay, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Characters', href: '#characters' },
  { label: 'Episodes', href: '#episodes' },
  { label: 'Manga', href: '#manga' },
  { label: 'Archive', href: '#archive' },
];

const LOGO_SRC = '/assets/images/Takopi_full_1ad38ea1.webp';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#EAE3DC]/10 bg-[#09090C]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 font-display text-sm sm:text-base font-semibold tracking-[0.06em] text-[#EAE3DC] whitespace-nowrap shrink-0 transition-transform duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D88C9A]"
        >
          <img
            src={LOGO_SRC}
            alt="Takopi logo"
            referrerPolicy="no-referrer"
            className="h-7 w-7 object-contain shrink-0"
          />
          <span>Takopi’s Original Sin</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#9C938C]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-[#9C938C] transition-all duration-150 hover:text-[#EAE3DC] active:scale-95 whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#D88C9A] after:transition-all after:duration-200 hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D88C9A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          {/* Desktop: TvMinimalPlay icon only */}
          <a
            href="#episodes"
            aria-label="Watch Episodes"
            title="Watch Episodes"
            className="hidden md:inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#D88C9A] text-[#09090C] transition-all duration-150 hover:bg-[#E5A4B0] active:scale-90 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EAE3DC]"
          >
            <TvMinimalPlay className="h-5 w-5" />
          </a>

          <motion.button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm text-[#EAE3DC] transition-colors hover:bg-[#17161D] md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D88C9A]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex"
                >
                  <X className="h-5 w-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ opacity: 0, rotate: 90, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -90, scale: 0.8 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex"
                >
                  <Menu className="h-5 w-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {mobileOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#EAE3DC]/10 bg-[#0D0C11] md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1 px-4 py-4">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -6 }}
                  transition={{ duration: 0.18, delay: idx * 0.04 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center justify-between rounded-sm px-2.5 text-sm font-medium text-[#EAE3DC]/90 transition-colors hover:bg-[#17161D] hover:text-[#D88C9A] whitespace-nowrap"
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true" className="text-xs text-[#D88C9A]/60">
                    →
                  </span>
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.2, delay: NAV_LINKS.length * 0.04 }}
                className="mt-2 border-t border-[#EAE3DC]/10 pt-3"
              >
                {/* Mobile: TvMinimalPlay icon + text */}
                <a
                  href="#episodes"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm bg-[#D88C9A] px-4 py-2.5 text-sm font-semibold text-[#09090C] transition-all duration-150 hover:bg-[#E5A4B0] active:scale-[0.98]"
                >
                  <TvMinimalPlay className="h-4 w-4 shrink-0" />
                  <span>Watch Episodes</span>
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
