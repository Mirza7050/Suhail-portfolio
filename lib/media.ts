import type { WorkVideoSource } from "@/lib/content";

export function isPlaceholderText(text: string): boolean {
  const trimmed = text.trim();
  return /^\[.+\]$/.test(trimmed);
}

/**
 * Converts a YouTube URL/ID into an autoplay embed URL with privacy-friendly domain.
 */
export function getYouTubeEmbedUrl(input: string): string | null {
  const raw = input.trim();
  if (!raw) return null;

  // Bare 11-char video ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(raw)) {
    return `https://www.youtube-nocookie.com/embed/${raw}?autoplay=1&rel=0&modestbranding=1`;
  }

  try {
    const url = new URL(raw);
    const host = url.hostname.replace(/^www\./, "");
    let id = "";

    if (host === "youtu.be") {
      id = url.pathname.split("/").filter(Boolean)[0] ?? "";
    } else if (host.includes("youtube.com") || host.includes("youtube-nocookie.com")) {
      if (url.pathname === "/watch") {
        id = url.searchParams.get("v") ?? "";
      } else {
        const segments = url.pathname.split("/").filter(Boolean);
        if (["embed", "shorts", "live", "v"].includes(segments[0] ?? "")) {
          id = segments[1] ?? "";
        }
      }
    }

    if (!id) return null;
    return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&modestbranding=1`;
  } catch {
    return null;
  }
}

function extractDriveFileId(input: string): string | null {
  const raw = input.trim();
  if (!raw) return null;

  // Bare Drive file ID
  if (/^[a-zA-Z0-9_-]{20,}$/.test(raw)) {
    return raw;
  }

  try {
    const url = new URL(raw);
    if (!url.hostname.includes("drive.google.com")) return null;
    const match = url.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    return match?.[1] ?? url.searchParams.get("id") ?? null;
  } catch {
    return null;
  }
}

/**
 * Routes a Drive file ID through our same-origin byte-range streaming endpoint
 * (/api/video/[id]) so native HTML5 <video> plays inline on one tap with zero
 * CORS/CORP errors and zero external player branding.
 */
export function getDriveDirectStreamUrl(input: string): string | null {
  const id = extractDriveFileId(input);
  if (!id) return null;
  return `/api/video/${encodeURIComponent(id)}`;
}

/**
 * Converts a Google Drive share link or file ID into a /preview iframe fallback URL.
 */
export function getDriveEmbedUrl(input: string): string | null {
  const id = extractDriveFileId(input);
  if (!id) return null;
  return `https://drive.google.com/file/d/${encodeURIComponent(id)}/preview`;
}

const DEFAULT_R2_BASE_URL =
  "https://pub-a380596e4e464d3ebc37b6ce281832d1.r2.dev";

/**
 * Resolves local /public paths, full https:// URLs, or relative object keys
 * using NEXT_PUBLIC_R2_BASE_URL (falling back to the project's R2 public URL).
 */
export function resolveR2OrPublicUrl(src: string): string {
  const trimmed = src.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed) || trimmed.startsWith("/")) {
    return trimmed;
  }
  const base = (
    process.env.NEXT_PUBLIC_R2_BASE_URL || DEFAULT_R2_BASE_URL
  ).replace(/\/+$/, "");
  return `${base}/${trimmed.replace(/^\/+/, "")}`;
}

export function resolveVideoSource(video: WorkVideoSource): {
  kind: "mp4" | "iframe" | "empty";
  url: string | null;
  fallbackUrl: string | null;
  poster?: string;
} {
  const src = video.src.trim();
  const poster = video.poster ? resolveR2OrPublicUrl(video.poster) : undefined;
  if (!src) return { kind: "empty", url: null, fallbackUrl: null, poster };

  if (video.type === "mp4") {
    return {
      kind: "mp4",
      url: resolveR2OrPublicUrl(src),
      fallbackUrl: null,
      poster,
    };
  }

  if (video.type === "youtube") {
    const embed = getYouTubeEmbedUrl(src);
    return embed
      ? { kind: "iframe", url: embed, fallbackUrl: null, poster }
      : { kind: "empty", url: null, fallbackUrl: null, poster };
  }

  if (video.type === "drive") {
    const direct = getDriveDirectStreamUrl(src);
    const embed = getDriveEmbedUrl(src);
    return direct
      ? { kind: "mp4", url: direct, fallbackUrl: embed, poster }
      : { kind: "empty", url: null, fallbackUrl: null, poster };
  }

  return { kind: "empty", url: null, fallbackUrl: null, poster };
}
