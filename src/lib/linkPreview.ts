export function linkHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function youtubeVideoId(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtube.com")) return u.searchParams.get("v");
    if (u.hostname === "youtu.be") return u.pathname.slice(1).split("/")[0] || null;
    return null;
  } catch {
    return null;
  }
}

export function isYouTubeUrl(url: string): boolean {
  return youtubeVideoId(url) !== null;
}

/** URL to load inside the hover preview iframe (non-YouTube). */
export function embedPreviewUrl(url: string): string {
  if (isYouTubeUrl(url)) return url;
  return url;
}

export function youtubeEmbedUrl(url: string, origin?: string): string | null {
  const id = youtubeVideoId(url);
  if (!id) return null;
  const params = new URLSearchParams({
    rel: "0",
    modestbranding: "1",
    playsinline: "1",
  });
  if (origin) params.set("origin", origin);
  return `https://www.youtube.com/embed/${id}?${params}`;
}
