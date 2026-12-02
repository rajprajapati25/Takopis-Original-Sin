export interface CharacterProfile {
  id: string;
  name: string;
  japaneseName: string;
  role: string;
  motif: string;
  quote: string;
  summary: string;
  iconImage: string;
  popupImage: string;
}

export interface AnalysisEssay {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  pullQuote: string;
  paragraphs: string[];
  chapters: string;
}

export interface EpisodeEntry {
  id: string;
  num: number;
  code: string;
  number: string;
  title: string;
  date: string;
  rating: number;
  votes: string;
  chapterRef: string;
  synopsis: string;
  coverImage: string;
  imageAlt: string;
  reelCount: number;
  reels: string[];
}

export interface ReaderReflection {
  id: string;
  author: string;
  reference: string;
  date: string;
  note: string;
}

export const HERO_ARTWORK = '/assets/images/27329d7ac266f193fca93cffd2655bbe_5f5b0b60.jpg';
export const EPISODE_BACKDROP = '/src/assets/images/episode_backdrop_1795944145651.jpg';

export const CHARACTERS: CharacterProfile[] = [
  {
    id: 'takopi',
    name: 'Takopi',
    japaneseName: 'タコピー',
    role: 'Happian Visitor · Gadget Bearer',
    motif: 'The Happy Camera',
    quote: '“I only wanted everyone to smile, Pi.”',
    summary:
      'Born on a planet unaware of malice, Takopi arrives on Earth with innocent tools meant to mend sorrow. Through endless resets, pure goodwill collides with wounds too deep for simple magic.',
    iconImage: '/assets/images/573207_c8ad46cb.jpg',
    popupImage: '/assets/characters/takopi_popup.png',
  },
  {
    id: 'shizuka',
    name: 'Shizuka Kuze',
    japaneseName: '久世 しずか',
    role: 'Fourth-Grade Student · Chappy’s Owner',
    motif: 'Faded Pink Ribbon',
    quote: '“Nothing ever changes, no matter how many times we start over.”',
    summary:
      'Isolated at school and neglected at home, Shizuka endures silent cruelty with hollow resignation. Her only anchor is Chappy—until grief turns quiet endurance into something far colder.',
    iconImage: '/assets/images/573206_89c18a57.jpg',
    popupImage: '/assets/characters/shizuka_popup.png',
  },
  {
    id: 'marina',
    name: 'Marina Kirarazaka',
    japaneseName: '雲母坂 まりな',
    role: 'Classmate · Mirror of Sorrow',
    motif: 'Rusted Rooftop Railings',
    quote: '“If someone has to suffer, why shouldn’t it be her?”',
    summary:
      'Behind hostility lies a fractured household where affection is conditional and pain is passed downward. Marina mirrors Shizuka’s tragedy from the opposite side of the same broken glass.',
    iconImage: '/assets/images/584540_eb5beafd.jpg',
    popupImage: '/assets/characters/marina_popup.png',
  },
  {
    id: 'naoki',
    name: 'Naoki Azuma',
    japaneseName: '東 直樹',
    role: 'Class Representative · Quiet Witness',
    motif: 'Rain-Streaked Study Window',
    quote: '“Tell me what to do, and I’ll carry it for you.”',
    summary:
      'Crushed under impossible academic expectations and invisible at his own table, Naoki mistakes complicity for connection—discovering too late the price of looking away.',
    iconImage: '/assets/images/584539_1c09bb73.jpg',
    popupImage: '/assets/characters/naoki_popup.png',
  },
];

export const STORY_ANALYSES: AnalysisEssay[] = [
  {
    id: 'illusion-of-smiles',
    index: '01',
    title: 'The Illusion of Simple Smiles',
    subtitle: 'Innocence as a tragic lens',
    chapters: 'Chapters 01–04',
    pullQuote: 'A smile forced by a gadget only hides the fracture beneath.',
    paragraphs: [
      'Taizan 5 frames despair beside round, storybook optimism. Takopi enters a stark suburban world speaking in soft syllables, convinced that a ribbon or camera can erase years of neglect.',
      'The horror comes not from monsters, but from how easily well-meaning ignorance misreads human pain—turning every attempt at rescue into another quiet wound.',
    ],
  },
  {
    id: 'inherited-fractures',
    index: '02',
    title: 'Inherited Fractures',
    subtitle: 'How adult cruelty echoes in children',
    chapters: 'Chapters 05–11',
    pullQuote: 'Every bruise in the classroom begins behind a closed front door.',
    paragraphs: [
      'Neither Shizuka nor Marina exists in isolation. Their cruelty and numbness trace directly back to parents consumed by resentment, absence, and unspoken grief.',
      'By refusing clear heroes or villains, the story turns the playground into a dimly lit stage where children enact the exact abandonment they learned at home.',
    ],
  },
  {
    id: 'polaroid-loops',
    index: '03',
    title: 'Polaroid Loops & Original Sin',
    subtitle: 'Memory, guilt, and the cost of remembering',
    chapters: 'Chapters 12–16',
    pullQuote: 'To truly understand another person, you must first survive knowing them.',
    paragraphs: [
      'The Happy Camera promises erasure—rewind the frame, fix the mistake, smile again. Yet every reset leaves Takopi heavier with the truth that sorrow cannot simply be undone.',
      'Salvation arrives only in an unrecorded silence: not by erasing pain, but by leaving a faint impression of warmth that two lonely girls finally recognize in one another.',
    ],
  },
];

export const AVERAGE_EPISODE_RATING = 9.4;

export const DEFAULT_EPISODES: EpisodeEntry[] = [
  {
    id: 'ep-01',
    num: 1,
    code: 'S1.E1',
    number: 'EP. 01',
    title: '2016-nen no kimi e',
    date: 'Fri, Jun 27, 2025',
    rating: 9.5,
    votes: '14K',
    chapterRef: 'Chapter 01',
    synopsis:
      'Shizuka lives a painful life until things start to take a sudden turn when she meets an alien named Takopi.',
    coverImage: '/assets/episodes/ep1.jpg',
    imageAlt: '2016-nen no kimi e (2025)',
    reelCount: 34,
    reels: [
      'https://www.instagram.com/p/DgaGwcmOqz0/',
      'https://www.instagram.com/p/DgaHOWHB-tV/',
      'https://www.instagram.com/p/Dgb1Zucu1f0/',
      'https://www.instagram.com/p/Dgb10YSvF9p/',
      'https://www.instagram.com/p/Dgb2LAppRHV/',
      
      // Add remaining EP. 01 Instagram Reel URLs here (total 34)
    ],
  },
  {
    id: 'ep-02',
    num: 2,
    code: 'S1.E2',
    number: 'EP. 02',
    title: 'Takopî no kyûsai',
    date: 'Fri, Jul 4, 2025',
    rating: 9.5,
    votes: '10K',
    chapterRef: 'Chapters 02–03',
    synopsis:
      'Takopi makes various attempts to help Shizuka, but things don’t seem to work in his favor.',
    coverImage: '/assets/episodes/ep2.jpg',
    imageAlt: 'Takopî no kyûsai (2025)',
    reelCount: 17,
    reels: [
      // Add EP. 02 Instagram Reel URLs here (total 17)
    ],
  },
  {
    id: 'ep-03',
    num: 3,
    code: 'S1.E3',
    number: 'EP. 03',
    title: 'Takopî no kokkai',
    date: 'Fri, Jul 11, 2025',
    rating: 9.2,
    votes: '9.7K',
    chapterRef: 'Chapters 04–06',
    synopsis:
      'Takopi realizes something important while covering up the crime with Shizuka and Naoki.',
    coverImage: '/assets/episodes/ep3.jpg',
    imageAlt: 'Takopî no kokkai (2025)',
    reelCount: 22,
    reels: [
      // Add EP. 03 Instagram Reel URLs here (total 22)
    ],
  },
  {
    id: 'ep-04',
    num: 4,
    code: 'S1.E4',
    number: 'EP. 04',
    title: 'Azuma-kun no kyuusai',
    date: 'Fri, Jul 18, 2025',
    rating: 9.4,
    votes: '9.4K',
    chapterRef: 'Chapters 07–10',
    synopsis:
      'After a shocking incident, Azuma struggles with guilt and loyalty, while Shizuka calmly plans her next move.',
    coverImage: '/assets/episodes/ep4.jpg',
    imageAlt: 'Anna Nagase and Yumi Uchiyama in Azuma-kun no kyuusai (2025)',
    reelCount: 21,
    reels: [
      // Add EP. 04 Instagram Reel URLs here (total 21)
    ],
  },
  {
    id: 'ep-05',
    num: 5,
    code: 'S1.E5',
    number: 'EP. 05',
    title: '2022-nen no kimi e',
    date: 'Fri, Jul 25, 2025',
    rating: 9.6,
    votes: '11K',
    chapterRef: 'Chapters 11–13',
    synopsis: 'Shizuka goes to Tokyo, and Takopi remembers something important.',
    coverImage: '/assets/episodes/ep5.jpg',
    imageAlt: '2022-nen no kimi e (2025)',
    reelCount: 24,
    reels: [
      // Add EP. 05 Instagram Reel URLs here (total 24)
    ],
  },
  {
    id: 'ep-06',
    num: 6,
    code: 'S1.E6',
    number: 'EP. 06',
    title: '2016-nen no kimitachi e',
    date: 'Fri, Aug 1, 2025',
    rating: 9.3,
    votes: '9.8K',
    chapterRef: 'Chapters 14–16',
    synopsis:
      'Takopi makes an important decision that will save not only Shizuka but also Marina and Naoki.',
    coverImage: '/assets/episodes/ep6.jpg',
    imageAlt: '2016-nen no kimitachi e (2025)',
    reelCount: 22,
    reels: [
      // Add EP. 06 Instagram Reel URLs here (total 22)
    ],
  },
];

export const DEFAULT_REFLECTIONS: ReaderReflection[] = [
  {
    id: 'ref-1',
    author: 'K. Morita',
    reference: 'Chapter 16',
    date: 'Autumn 2024',
    note: 'The ending never asks for forgiveness—it simply leaves two grieving kids sharing a single quiet laugh over a forgotten drawing. That restraint broke me.',
  },
  {
    id: 'ref-2',
    author: 'Sora H.',
    reference: 'Chapter 03',
    date: 'Winter 2024',
    note: 'Seeing Takopi smile while completely misunderstanding the dark frame behind him is still the sharpest visual contrast I have ever read in manga.',
  },
  {
    id: 'ref-3',
    author: 'Mina Takahashi',
    reference: 'Chapter 11',
    date: 'Spring 2025',
    note: 'Marina’s story hits harder on a second read. You realize she was never a monster—just a mirror cracked by the exact same loneliness.',
  },
  {
    id: 'ref-4',
    author: 'Renji V.',
    reference: 'Full Series',
    date: 'Summer 2025',
    note: 'Sixteen chapters felt like an entire lifetime under rain clouds. Minimalist ink, devastating silence.',
  },
];
