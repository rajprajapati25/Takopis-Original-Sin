export interface ParsedInstagramReel {
  code: string;
  kind: 'reel' | 'p' | 'tv';
  embedUrl: string;
  canonicalUrl: string;
}

/**
 * Extracts an Instagram shortcode and generates a clean embed URL.
 * Supports:
 * - https://www.instagram.com/reel/<CODE>/
 * - https://www.instagram.com/reels/<CODE>/
 * - https://www.instagram.com/<username>/reel/<CODE>/
 * - https://www.instagram.com/p/<CODE>/
 * - https://www.instagram.com/tv/<CODE>/
 */
export function parseInstagramReelUrl(rawUrl: string): ParsedInstagramReel | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  let normalized = trimmed;
  if (!/^https?:\/\//i.test(normalized)) {
    normalized = `https://${normalized}`;
  }

  let parsed: URL;
  try {
    parsed = new URL(normalized);
  } catch {
    return null;
  }

  const host = parsed.hostname.toLowerCase();
  if (
    host !== 'instagram.com' &&
    host !== 'www.instagram.com' &&
    host !== 'm.instagram.com'
  ) {
    return null;
  }

  const segments = parsed.pathname
    .split('/')
    .map((segment) => segment.trim())
    .filter(Boolean);

  for (let i = 0; i < segments.length - 1; i++) {
    const marker = segments[i].toLowerCase();
    const candidateCode = segments[i + 1];
    if (
      (marker === 'reel' || marker === 'reels' || marker === 'p' || marker === 'tv') &&
      /^[A-Za-z0-9_-]{5,}$/.test(candidateCode)
    ) {
      const kind: 'reel' | 'p' | 'tv' =
        marker === 'p' ? 'p' : marker === 'tv' ? 'tv' : 'reel';
      const canonicalKind = kind === 'reel' ? 'reel' : kind;
      return {
        code: candidateCode,
        kind,
        embedUrl: `https://www.instagram.com/${canonicalKind}/${candidateCode}/embed/?theme=dark`,
        canonicalUrl: `https://www.instagram.com/${canonicalKind}/${candidateCode}/`,
      };
    }
  }

  return null;
}
