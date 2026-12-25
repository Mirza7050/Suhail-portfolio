import { NextRequest } from "next/server";
import { SITE_CONTENT } from "@/lib/content";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function collectAllowedDriveIds(): Set<string> {
  const ids = new Set<string>();
  const addFromSrc = (src: string) => {
    const match = src.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (match?.[1]) ids.add(match[1]);
  };

  for (const item of SITE_CONTENT.work.longVideos.items) {
    if (item.video.type === "drive") addFromSrc(item.video.src);
  }
  for (const item of SITE_CONTENT.work.shortVideos.items) {
    if (item.video.type === "drive") addFromSrc(item.video.src);
  }
  for (const cat of SITE_CONTENT.work.vault.categories) {
    for (const clip of cat.items) {
      if (clip.video.type === "drive") addFromSrc(clip.video.src);
    }
  }
  return ids;
}

const ALLOWED_DRIVE_IDS = collectAllowedDriveIds();

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (!id || !/^[a-zA-Z0-9_-]{20,}$/.test(id) || !ALLOWED_DRIVE_IDS.has(id)) {
    return new Response("Not found", { status: 404 });
  }

  const upstreamUrl = `https://drive.usercontent.google.com/download?id=${encodeURIComponent(id)}&export=download&confirm=t`;
  const upstreamHeaders = new Headers();
  const range = req.headers.get("range");
  if (range) {
    upstreamHeaders.set("Range", range);
  }

  try {
    const upstream = await fetch(upstreamUrl, {
      method: "GET",
      headers: upstreamHeaders,
      redirect: "follow",
      cache: "no-store",
    });

    if (!upstream.ok || !upstream.body) {
      return new Response("Video unavailable", { status: 502 });
    }

    const rawType = upstream.headers.get("content-type") ?? "";
    if (rawType.includes("text/html")) {
      // Upstream returned a warning/error HTML page rather than video bytes
      return new Response("Video stream unavailable", { status: 502 });
    }

    const headers = new Headers();
    headers.set(
      "Content-Type",
      rawType.startsWith("video/") ? rawType : "video/mp4"
    );
    headers.set("Accept-Ranges", "bytes");
    headers.set("Cache-Control", "public, max-age=86400");

    const contentLength = upstream.headers.get("content-length");
    if (contentLength) headers.set("Content-Length", contentLength);

    const contentRange = upstream.headers.get("content-range");
    if (contentRange) headers.set("Content-Range", contentRange);

    return new Response(upstream.body, {
      status: upstream.status === 206 ? 206 : 200,
      headers,
    });
  } catch {
    return new Response("Stream error", { status: 502 });
  }
}
