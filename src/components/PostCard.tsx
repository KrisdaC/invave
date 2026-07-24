"use client";

import Image from "next/image";
import { useState } from "react";
import { getEmbedUrl } from "@/lib/video";

export default function PostCard({
  title,
  poster,
  videoProvider,
  videoId,
}: {
  title: string;
  poster: string;
  videoProvider: string;
  videoId: string;
}) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-black">
      {isPlaying ? (
        <iframe
          src={getEmbedUrl(videoProvider, videoId)}
          className="absolute inset-0 h-full w-full"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          title={title}
        />
      ) : (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          className="group absolute inset-0 h-full w-full"
          aria-label={`Play ${title}`}
        >
          <Image
            src={poster}
            alt={title}
            fill
            className="object-cover transition-opacity group-hover:opacity-90"
          />
          <svg
            viewBox="0 0 100 100"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[16%] w-[16%] -translate-x-1/2 -translate-y-1/2"
          >
            <polygon
              points="30,18 82,50 30,82"
              fill="none"
              stroke="white"
              strokeWidth="6"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}
    </div>
  );
}
