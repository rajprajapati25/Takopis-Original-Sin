import { useEffect, useState } from 'react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import { CHARACTERS, CharacterProfile } from '../data/archiveData';

function CharacterPortrait({
  character,
  onSelect,
}: {
  character: CharacterProfile;
  onSelect: (char: CharacterProfile) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(character)}
      aria-label={`View ${character.name} popup artwork`}
      className="group relative flex aspect-[3/4] w-full flex-col justify-between overflow-hidden border border-[#EAE3DC]/12 bg-[#111015] text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D88C9A]/60 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D88C9A]"
    >
      <div className="absolute inset-0 overflow-hidden bg-[#17161D]">
        {!imgFailed ? (
          <img
            src={character.iconImage}
            alt={`${character.name} character icon`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.05]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_center,#1F181E_0%,#09090C_80%)] p-4">
            <span className="font-display text-lg text-[#9C938C]">{character.name}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090C] via-[#09090C]/60 via-35% to-transparent" />
      </div>

      <div className="relative z-10 flex w-full justify-end p-2.5 sm:p-3.5">
        <span
          aria-hidden="true"
          className="inline-flex h-8 w-8 items-center justify-center border border-[#EAE3DC]/20 bg-[#09090C]/75 text-[#EAE3DC]/85 backdrop-blur-xs transition-colors duration-200 group-hover:border-[#D88C9A] group-hover:bg-[#09090C] group-hover:text-[#D88C9A]"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </span>
      </div>

      <div className="relative z-10 p-3 sm:p-5">
        <p className="text-[11px] sm:text-xs tracking-[0.12em] uppercase text-[#D88C9A]">
          {character.japaneseName}
        </p>
        <h3 className="font-display mt-0.5 sm:mt-1 text-base sm:text-xl font-semibold tracking-wide text-[#EAE3DC]">
          {character.name}
        </h3>
        <p className="mt-1 hidden sm:block text-xs tracking-[0.01em] text-[#B6ACA4] line-clamp-1">
          {character.role}
        </p>
        <div className="mt-2 flex items-center gap-1 text-[10px] sm:text-[11px] font-medium tracking-[0.12em] uppercase text-[#C8BFB7] transition-colors duration-200 group-hover:text-[#D88C9A]">
          <span>Click to view</span>
          <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </button>
  );
}

export default function CharacterGallery() {
  const [selected, setSelected] = useState<CharacterProfile | null>(null);
  const [modalImgFailed, setModalImgFailed] = useState(false);

  useEffect(() => {
    setModalImgFailed(false);
    if (!selected) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelected(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  return (
    <section
      id="characters"
      className="border-b border-[#EAE3DC]/10 bg-[#09090C] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              className="font-display text-2xl font-semibold tracking-[0.03em] text-[#EAE3DC] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Character Gallery
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#9C938C] sm:text-right">
            Select any character card to reveal their manga artwork and quote.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-4">
          {CHARACTERS.map((character) => (
            <CharacterPortrait
              key={character.id}
              character={character}
              onSelect={setSelected}
            />
          ))}
        </div>
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="character-modal-title"
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden border border-[#EAE3DC]/15 bg-[#111015]"
          >
            <button
              type="button"
              aria-label="Close character artwork popup"
              onClick={() => setSelected(null)}
              className="absolute right-3 top-3 z-20 inline-flex h-11 w-11 items-center justify-center border border-[#EAE3DC]/20 bg-[#09090C]/85 text-[#EAE3DC] transition-colors hover:border-[#D88C9A] hover:text-[#D88C9A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D88C9A]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-square w-full overflow-hidden bg-[#09090C]">
              {!modalImgFailed ? (
                <img
                  src={selected.popupImage}
                  alt={`${selected.name} manga illustration`}
                  referrerPolicy="no-referrer"
                  onError={() => setModalImgFailed(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#17161D]">
                  <span className="font-display text-lg text-[#9C938C]">{selected.name}</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090C] via-[#09090C]/70 via-30% to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-xs tracking-[0.14em] uppercase text-[#D88C9A]">
                  {selected.japaneseName} <span aria-hidden="true">·</span> {selected.motif}
                </p>
                <h3
                  id="character-modal-title"
                  className="font-display mt-1 text-2xl font-semibold text-[#EAE3DC]"
                >
                  {selected.name}
                </h3>
                <p className="mt-2 font-display text-xs italic text-[#EAE3DC]/90 sm:text-sm">
                  {selected.quote}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
