import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig, Plugin} from 'vite';

const IMAGE_EXT_RE = /\.(png|jpe?g|webp|avif|gif)$/i;

function resolveChapterFolder(mangaRoot: string, chapterNum: number): {folderName: string; dirPath: string} | null {
  const candidates = [`Ch${chapterNum}`, `ch${chapterNum}`];
  for (const name of candidates) {
    const candidatePath = path.join(mangaRoot, name);
    if (fs.existsSync(candidatePath) && fs.statSync(candidatePath).isDirectory()) {
      return {folderName: name, dirPath: candidatePath};
    }
  }
  return null;
}

function getChapterPagesFromDisk(publicDir: string, chapterId: string): string[] {
  const match = /^ch-(\d{2})$/.exec(chapterId);
  if (!match) return [];
  const chapterNum = Number(match[1]);
  if (chapterNum < 1 || chapterNum > 16) return [];

  const mangaRoot = path.join(publicDir, 'assets', 'manga');
  const resolved = resolveChapterFolder(mangaRoot, chapterNum);
  if (!resolved) return [];

  return fs
    .readdirSync(resolved.dirPath)
    .filter((file) => IMAGE_EXT_RE.test(file) && !file.startsWith('.'))
    .sort((a, b) => a.localeCompare(b, 'en', {numeric: true}))
    .map((file) => `/assets/manga/${resolved.folderName}/${file}`);
}

function getAllChapterCountsFromDisk(publicDir: string): Record<string, number> {
  const counts: Record<string, number> = {};
  for (let i = 1; i <= 16; i++) {
    const id = `ch-${String(i).padStart(2, '0')}`;
    counts[id] = getChapterPagesFromDisk(publicDir, id).length;
  }
  return counts;
}

function getAllChapterSummariesFromDisk(
  publicDir: string
): Record<string, {count: number; cover: string | null}> {
  const summaries: Record<string, {count: number; cover: string | null}> = {};
  for (let i = 1; i <= 16; i++) {
    const id = `ch-${String(i).padStart(2, '0')}`;
    const pages = getChapterPagesFromDisk(publicDir, id);
    summaries[id] = {
      count: pages.length,
      cover: pages[0] ?? null,
    };
  }
  return summaries;
}

function mangaManifestPlugin(publicDir: string): Plugin {
  return {
    name: 'manga-manifest-plugin',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const reqUrl = (req.url || '').split('?')[0];

        if (reqUrl === '/api/manga-counts') {
          const counts = getAllChapterCountsFromDisk(publicDir);
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Cache-Control', 'no-store');
          res.end(JSON.stringify(counts));
          return;
        }

        if (reqUrl === '/api/manga-summary') {
          const summary = getAllChapterSummariesFromDisk(publicDir);
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Cache-Control', 'no-store');
          res.end(JSON.stringify(summary));
          return;
        }

        const chapterMatch = /^\/api\/manga\/(ch-\d{2})$/.exec(reqUrl);
        if (chapterMatch) {
          const chapterId = chapterMatch[1];
          const pages = getChapterPagesFromDisk(publicDir, chapterId);
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.setHeader('Cache-Control', 'no-store');
          res.end(JSON.stringify({pages}));
          return;
        }

        next();
      });
    },
    closeBundle(error?: Error): void {
      if (error) return;
      const distDir = path.resolve(__dirname, 'dist');
      if (!fs.existsSync(distDir)) return;

      const manifestDir = path.join(distDir, 'manga-manifest');
      fs.mkdirSync(manifestDir, {recursive: true});

      const counts = getAllChapterCountsFromDisk(publicDir);
      fs.writeFileSync(path.join(manifestDir, 'counts.json'), JSON.stringify(counts));

      const summary = getAllChapterSummariesFromDisk(publicDir);
      fs.writeFileSync(path.join(manifestDir, 'summary.json'), JSON.stringify(summary));

      for (let i = 1; i <= 16; i++) {
        const id = `ch-${String(i).padStart(2, '0')}`;
        const pages = getChapterPagesFromDisk(publicDir, id);
        fs.writeFileSync(path.join(manifestDir, `${id}.json`), JSON.stringify({pages}));
      }
    },
  };
}

export default defineConfig(() => {
  const publicDir = path.resolve(__dirname, 'public');

  return {
    plugins: [
      react(),
      tailwindcss(),
      mangaManifestPlugin(publicDir),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
