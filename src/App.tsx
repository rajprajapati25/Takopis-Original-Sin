import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CharacterGallery from './components/CharacterGallery';
import EpisodeReelsPlayer from './components/EpisodeReelsPlayer';
import MangaSection from './components/MangaSection';
import MangaReaderPage from './components/MangaReaderPage';
import ReaderArchive from './components/ReaderArchive';
import Footer from './components/Footer';

export default function App() {
  const [activeEpisodeIndex, setActiveEpisodeIndex] = useState(0);

  const mangaParam =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('manga')
      : null;

  if (mangaParam) {
    return <MangaReaderPage chapterId={mangaParam} />;
  }

  const scrollToEpisodes = () => {
    const el = document.getElementById('episodes');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#09090C] text-[#EAE3DC]">
      <Navbar />
      <main>
        <Hero onWatchEpisodes={scrollToEpisodes} />
        <CharacterGallery />
        <EpisodeReelsPlayer
          activeIndex={activeEpisodeIndex}
          onChangeIndex={setActiveEpisodeIndex}
        />
        <MangaSection />
        <ReaderArchive />
      </main>
      <Footer />
    </div>
  );
}
