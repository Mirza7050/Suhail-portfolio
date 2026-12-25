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

/**
 * Converts a Google Drive share link or file ID into a /preview iframe URL.
 */
export function getDriveEmbedUrl(input: string): string | null {
  const raw = input.trim();
  if (!raw) return null;

  // Bare Drive file ID
  if (/^[a-zA-Z0-9_-]{20,}$/.test(raw)) {
    return `https://drive.google.com/file/d/${raw}/preview`;
  }

  try {
    const url = new URL(raw);
    if (!url.hostname.includes("drive.google.com")) return null;

    const match = url.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    const id = match?.[1] ?? url.searchParams.get("id") ?? "";
    if (!id) return null;
    return `https://drive.google.com/file/d/${encodeURIComponent(id)}/preview`;
  } catch {
    return null;
  }
}

/**
 * Resolves local /public paths, full https:// URLs, or relative Cloudflare R2 object keys
 * when NEXT_PUBLIC_R2_BASE_URL is configured.
 */
export function resolveR2OrPublicUrl(src: string): string {
  const trimmed = src.trim();
  if (/^https?:\/\//i.test(trimmed) || trimmed.startsWith("/")) {
    return trimmed;
  }
  const base = (process.env.NEXT_PUBLIC_R2_BASE_URL ?? "").replace(/\/+$/, "");
  return base ? `${base}/${trimmed.replace(/^\/+/, "")}` : trimmed;
}

export function resolveVideoSource(video: WorkVideoSource): {
  kind: "mp4" | "iframe" | "empty";
  url: string | null;
} {
  const src = video.src.trim();
  if (!src) return { kind: "empty", url: null };

  if (video.type === "mp4") {
    return { kind: "mp4", url: resolveR2OrPublicUrl(src) };
  }

  if (video.type === "youtube") {
    const embed = getYouTubeEmbedUrl(src);
    return embed ? { kind: "iframe", url: embed } : { kind: "empty", url: null };
  }

  if (video.type === "drive") {
    const embed = getDriveEmbedUrl(src);
    return embed ? { kind: "iframe", url: embed } : { kind: "empty", url: null };
  }

  return { kind: "empty", url: null };
}
