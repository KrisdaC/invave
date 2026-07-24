export type VideoProvider = "vimeo" | "youtube";
export type ParsedVideo = { provider: VideoProvider; id: string };

export function parseVideoUrl(input: string): ParsedVideo | null {
  const value = input.trim();
  if (!value) return null;

  const youtubeWatch = value.match(
    /(?:youtube\.com\/watch\?v=|youtube\.com\/embed\/|youtu\.be\/)([\w-]+)/
  );
  if (youtubeWatch) {
    return { provider: "youtube", id: youtubeWatch[1] };
  }

  const vimeoMatch = value.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch) {
    return { provider: "vimeo", id: vimeoMatch[1] };
  }

  const bareDigits = value.match(/^(\d{6,})$/);
  if (bareDigits) {
    return { provider: "vimeo", id: bareDigits[1] };
  }

  return null;
}

export function getEmbedUrl(provider: string, id: string) {
  if (provider === "youtube") {
    return `https://www.youtube.com/embed/${id}?autoplay=1`;
  }
  return `https://player.vimeo.com/video/${id}?autoplay=1&title=0&byline=0&portrait=0`;
}
