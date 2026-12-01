import { Instagram } from 'lucide-react';

export default function Footer() {
  const navItems = [
    { label: 'Characters', href: '#characters' },
    { label: 'Episodes', href: '#episodes' },
    { label: 'Manga', href: '#manga' },
    { label: 'Archive', href: '#archive' },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-[#EAE3DC]/10 bg-[#09090C] py-14 sm:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_at_top,rgba(216,140,154,0.10)_0%,transparent_70%)]"
      />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-9 px-4 text-center sm:px-6 lg:px-8">
        {/* 1. Transparent Banner directly on UI background — zero border, zero box */}
        <div className="w-full max-w-[260px] sm:max-w-xs">
          <img
            src="/assets/images/footer_film_crew_banner.png"
            alt="Takopi’s Original Sin Archive Banner"
            width={1036}
            height={586}
            referrerPolicy="no-referrer"
            className="aspect-[1036/586] h-auto w-full object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.65)]"
          />
        </div>

        {/* 2. Four Editorial Navigation Links */}
        <nav
          aria-label="Footer navigation"
          className="grid w-full max-w-sm grid-cols-2 border-y border-[#EAE3DC]/10 sm:flex sm:w-auto sm:max-w-none sm:items-center sm:justify-center sm:gap-2 sm:px-4"
        >
          {navItems.map((item, idx) => (
            <div key={item.href} className="flex items-center justify-center">
              <a
                href={item.href}
                className="relative inline-flex min-h-[44px] w-full items-center justify-center px-4 py-2 text-xs font-medium tracking-[0.14em] uppercase text-[#C8BFB7] transition-colors duration-200 hover:text-[#D88C9A] active:scale-95 whitespace-nowrap after:absolute after:bottom-1.5 after:left-1/2 after:h-px after:w-0 after:-translate-x-1/2 after:bg-[#D88C9A] after:transition-all after:duration-200 hover:after:w-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D88C9A] sm:w-auto sm:px-5"
              >
                {item.label}
              </a>
              {idx < navItems.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden h-3 w-px bg-[#EAE3DC]/15 sm:inline-block"
                />
              )}
            </div>
          ))}
        </nav>

        {/* 3. Title & Description Text */}
        <div className="max-w-md space-y-2.5">
          <div aria-hidden="true" className="mx-auto h-px w-10 bg-[#D88C9A]/45" />
          <p className="font-display text-base font-semibold tracking-[0.08em] text-[#EAE3DC] sm:text-lg">
            Takopi’s Original Sin Archive
          </p>
          <p className="text-xs leading-relaxed text-[#9C938C] sm:text-[13px]">
            Unofficial fan digital monograph dedicated to Taizan 5’s 16-chapter manga.
          </p>
        </div>

        {/* 4. Instagram Account Link */}
        <a
          href="https://www.instagram.com/takopis.og.sin_hindi/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow @takopis.og.sin_hindi on Instagram"
          className="group inline-flex min-h-[40px] items-center gap-2 border border-[#EAE3DC]/12 bg-[#111015] px-4 py-2 font-mono text-xs tracking-wide text-[#C8BFB7] transition-all duration-200 hover:border-[#D88C9A]/60 hover:text-[#D88C9A] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D88C9A]"
        >
          <Instagram className="h-4 w-4 text-[#D88C9A] transition-transform duration-200 group-hover:scale-110" />
          <span>@takopis.og.sin_hindi</span>
        </a>
      </div>
    </footer>
  );
}
