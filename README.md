<div align="center">
  <img src="public/assets/images/Takopi_full_1ad38ea1.webp" alt="J2ME Logo" width="140"/>
  <h1>Takopi’s Original Sin</h1>
</div>

**Takopi’s Original Sin Archive** is a fan-made digital monograph, episode reels hub, and online manga reader dedicated to ***Takopi’s Original Sin*** (*タコピーの原罪*) by **Taizan 5**. Built with React, TypeScript, Vite, and Tailwind CSS, it pairs a dark, melancholic gothic aesthetic with a fast, distraction-free reading and viewing experience across desktop and mobile.

📸 **Instagram**: [@takopis.og.sin_hindi](https://www.instagram.com/takopis.og.sin_hindi/)


### 🌐 Live Web: [takopis-original-sin.vercel.app](https://takopis-original-sin.vercel.app/)


---

## 📖 About the Project

This archive brings together the story, characters, anime episodes, and manga chapters of *Takopi’s Original Sin* in one cohesive experience:

* **4 Main Character Dossiers** (Takopi, Shizuka Kuze, Marina Kirarazaka, Naoki Azuma)
* **6 Episode Reels Collections** with vertical `9:16` fullscreen Instagram Reels playback
* **16 Manga Chapters (`Ch1`–`Ch16`)** with dedicated reader tabs and on-demand per-chapter loading
* **Digital Memory Archive** for saving and filtering reader impressions locally

This project is created purely as a **non-commercial fan project** to appreciate Taizan 5’s work—with zero ads or monetization.

---

## ✨ Features

### 🏠 Hero & Navigation

* Full-bleed atmospheric hero artwork with mobile expandable synopsis (`Show more` / `Show less`)
* Direct quick-jump CTAs to **Watch Episodes** and **Character**
* Sticky responsive navigation bar featuring the Takopi icon, animated mobile dropdown drawer, and `@takopis.og.sin_hindi` Instagram badge

### 🎭 Character Gallery

* Responsive 2×2 (mobile) and 4-column (desktop) character showcase
* Clear click-to-view cues (`Maximize2` + `Click to view`) on every card
* Interactive square popup modal displaying full black-and-white manga character artwork, Japanese title, motif, and signature quote (`ESC` or click outside to close)

### 🎬 Episodes List & Fullscreen Reels Viewer

* Single-row header on both mobile and desktop with `01 / 06` index tracking and `<` / `>` episode switching
* 6-episode cover strip with centered Play launcher
* Fullscreen `9:16` vertical scroll-snap Instagram Reels player supporting keyboard arrows (`↑` / `↓`), touch swipe, and mouse scroll navigation

### 📚 Manga Chapters & Dedicated Reader

* 16-chapter grid (`CH. 01`–`CH. 16`) displaying each chapter’s first page as a subtle background cover with a soft hover blur effect
* **On-demand per-chapter loading**: opening any chapter in a new tab (`?manga=ch-XX`) fetches and renders only that chapter’s images—keeping the main page lightweight and isolated across chapters
* **Dynamic folder discovery**: dropping images into `public/assets/manga/Ch1` through `Ch16` automatically populates chapter page counts, first-page covers, and reader manifests
* **Strip & Page Reader Modes**:
  * **Strip Mode** for smooth vertical scrolling with desktop `<` / `>` page jump arrows
  * **Page Mode** for single-page reading with clickable page strip, keyboard arrows (`←` / `→`), and `100%–300%` zoom + drag-to-pan controls
  * Per-page loading indicators (`Loading Page...`) and retry support

### 🕯️ Digital Memory Archive

* Filterable reader reflection entries (`All Entries`, `Chapters 01–13`, `Finale & Full`)
* Featured spotlight entry plus interactive compose drawer backed by `localStorage`

---

## 🛠️ Tech Stack

* **React 19** + **TypeScript**
* **Vite 8** (with custom `manga-manifest-plugin` for dynamic chapter discovery & build manifests)
* **Tailwind CSS v4** (`@tailwindcss/vite`)
* **Lucide React** (icons)
* **Motion** (smooth mobile navigation & UI transitions)

---

## 📂 Project Structure

```text
├── public/
│   └── assets/
│       ├── characters/        # High-resolution character popup artworks
│       ├── episodes/          # Episode cover stills (ep1.jpg – ep6.jpg)
│       ├── images/            # Navbar logo, hero artwork, character icons, footer banner
│       └── manga/             # Chapter folders (Ch1/ – Ch16/) containing manga pages
├── src/
│   ├── components/
│   │   ├── CharacterGallery.tsx
│   │   ├── EpisodeReelsPlayer.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── MangaReaderPage.tsx
│   │   ├── MangaSection.tsx
│   │   ├── Navbar.tsx
│   │   └── ReaderArchive.tsx
│   ├── data/
│   │   ├── chapters/          # Static fallback chapter page lists
│   │   ├── archiveData.ts     # Characters, episodes, reels URLs, reflections
│   │   └── mangaData.ts       # Chapter metadata & on-demand manifest loaders
│   ├── utils/
│   │   └── instagram.ts       # Instagram Reel URL parser & embed helper
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

---

## 📁 Adding Manga Chapters (`Ch1` – `Ch16`)

Place naturally sorted page images (`.png`, `.jpg`, `.jpeg`, `.webp`) inside `public/assets/manga/Ch{number}/` (for example `public/assets/manga/Ch9/`). The Vite plugin automatically exposes:

* `/api/manga-summary` (dev) & `/manga-manifest/summary.json` (build) for chapter page counts and 1st-page covers
* `/api/manga/ch-XX` (dev) & `/manga-manifest/ch-XX.json` (build) for isolated per-chapter reading

---

## ▶️ How to Run Locally

### 1️⃣ Install Dependencies

```bash
npm install
```

### 2️⃣ Start the Development Server

```bash
npm run dev
```

The app will run locally at:

```text
http://localhost:3000/
```

### 3️⃣ Type-Check & Build for Production

```bash
npm run lint
npm run build
```

This generates optimized static assets and per-chapter manga manifests inside the `dist/` folder.

---

## ⚠️ Disclaimer

This website is a **non-commercial, fan-made archive**. All rights for *Takopi’s Original Sin* (*タコピーの原罪*), its characters, story, and manga artwork belong to **Taizan 5** and **Shueisha**. This project is created solely for appreciation and archival purposes.

---

## 🙌 Author

**Raj Prajapati**
Instagram: [@takopis.og.sin_hindi](https://www.instagram.com/takopis.og.sin_hindi/)

![Takopi’s Original Sin Footer Banner](public/assets/images/footer_film_crew_banner.png)
